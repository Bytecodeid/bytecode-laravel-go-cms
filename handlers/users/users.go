package users

import (
	"net/url"
	"strconv"

	"go.laravel.com/auth"
	"go.laravel.com/date"
	"go.laravel.com/hash"
	"go.laravel.com/inertia"
	"go.laravel.com/model"
	"go.laravel.com/validation"
	"go.laravel.com/validation/rule"
	"go.laravel.com/web"

	"app/models"
)

type UserFilters struct {
	Search  string `json:"search"`
	Sort    string `json:"sort"`
	Dir     string `json:"dir"`
	PerPage int    `json:"per_page"`
}

type StoreUser struct {
	Name     string `json:"name"`
	Email    string `json:"email" transform:"lowercase"`
	Password string `json:"password"`
}

func (f *StoreUser) Rules() validation.Rules {
	return validation.For(f,
		rule.Field(&f.Name, rule.Required, rule.Max(255)),
		rule.Field(&f.Email, rule.Required, rule.Email, rule.Max(255), model.Unique[models.User]()),
		rule.Field(&f.Password, rule.Required, rule.Min(8), hash.Password, rule.Confirmed),
	)
}

type UpdateUser struct {
	Name     string  `json:"name"`
	Email    string  `json:"email" transform:"lowercase"`
	Password *string `json:"password"`
}

func (f *UpdateUser) Rules(r *web.Request) (validation.Rules, error) {
	user, err := model.FromRoute[models.User](r, "user")
	if err != nil {
		return validation.Rules{}, err
	}

	return validation.For(f,
		rule.Field(&f.Name, rule.Required, rule.Max(255)),
		rule.Field(&f.Email, rule.Required, rule.Email, rule.Max(255), model.Unique[models.User]().Ignore(user)),
		rule.Field(&f.Password, rule.When(f.Password != nil, rule.Min(8), hash.Password, rule.Confirmed)),
	), nil
}

func Index(r *web.Request) *web.Response {
	var filters UserFilters
	if err := r.QueryInto(&filters); err != nil {
		return web.Fail(err)
	}

	filters.Sort = normalizeSort(filters.Sort)
	filters.Dir = normalizeDir(filters.Dir)
	filters.PerPage = normalizePerPage(filters.PerPage)

	query := model.Query[models.User]().
		When(filters.Search != "", func(q *model.Builder[models.User]) *model.Builder[models.User] {
			pattern := "%" + filters.Search + "%"
			return q.WhereGroup(func(q *model.Builder[models.User]) *model.Builder[models.User] {
				return q.WhereLike("name", pattern, false).OrWhereLike("email", pattern, false)
			})
		})

	if filters.Dir == "asc" {
		query = query.OrderBy(filters.Sort)
		if filters.Sort != "id" {
			query = query.OrderBy("id")
		}
	} else {
		query = query.OrderByDesc(filters.Sort)
		if filters.Sort != "id" {
			query = query.OrderByDesc("id")
		}
	}

	users, err := query.Paginate(r, r.Page(filters.PerPage))
	if err != nil {
		return web.Fail(err)
	}

	return inertia.Render("admin/users/Index", inertia.Props{
		"users": users.Appends(url.Values{
			"search":   {filters.Search},
			"sort":     {filters.Sort},
			"dir":      {filters.Dir},
			"per_page": {strconv.Itoa(filters.PerPage)},
		}),
		"filters": filters,
	})
}

func Create(r *web.Request) *web.Response {
	return inertia.Render("admin/users/Create", nil)
}

func Store(r *web.Request) *web.Response {
	form, err := r.Validate[StoreUser]()
	if err != nil {
		return web.Fail(err)
	}

	hashed, err := hash.Make(r, form.Password)
	if err != nil {
		return web.Fail(err)
	}

	now := date.Now(r)
	user := models.User{
		Name:            form.Name,
		Email:           form.Email,
		EmailVerifiedAt: &now,
		Password:        hashed,
	}

	if err := model.Create(r, &user); err != nil {
		return web.Fail(err)
	}

	r.Session().Flash("status", "User berhasil ditambahkan.")

	return web.RedirectRoute("admin.users.index")
}

func Edit(r *web.Request) *web.Response {
	user, err := model.FromRoute[models.User](r, "user")
	if err != nil {
		return web.Fail(err)
	}

	return inertia.Render("admin/users/Edit", inertia.Props{
		"user": user,
	})
}

func Update(r *web.Request) *web.Response {
	user, err := model.FromRoute[models.User](r, "user")
	if err != nil {
		return web.Fail(err)
	}

	form, err := r.Validate[UpdateUser]()
	if err != nil {
		return web.Fail(err)
	}

	user.Name = form.Name
	user.Email = form.Email

	current := models.CurrentUser(r)
	if form.Password != nil && current != nil && current.ID == user.ID {
		if err := model.Save(r, &user); err != nil {
			return web.Fail(err)
		}

		if err := auth.UpdatePassword(r, *form.Password); err != nil {
			return web.Fail(err)
		}
	} else {
		if form.Password != nil {
			hashed, err := hash.Make(r, *form.Password)
			if err != nil {
				return web.Fail(err)
			}
			user.Password = hashed
		}

		if err := model.Save(r, &user); err != nil {
			return web.Fail(err)
		}
	}

	r.Session().Flash("status", "Data user berhasil diperbarui.")

	return web.RedirectRoute("admin.users.index")
}

func Destroy(r *web.Request) *web.Response {
	user, err := model.FromRoute[models.User](r, "user")
	if err != nil {
		return web.Fail(err)
	}

	if err := auth.Authorize(r, models.DeleteUser(&user)); err != nil {
		return web.Fail(err)
	}

	if err := model.Delete(r, &user); err != nil {
		return web.Fail(err)
	}

	r.Session().Flash("status", "User berhasil dihapus.")

	return web.RedirectRoute("admin.users.index")
}

func normalizeSort(sort string) string {
	switch sort {
	case "name", "email", "created_at", "id":
		return sort
	default:
		return "id"
	}
}

func normalizeDir(dir string) string {
	if dir == "asc" {
		return "asc"
	}
	return "desc"
}

func normalizePerPage(perPage int) int {
	switch perPage {
	case 10, 25, 50, 100:
		return perPage
	default:
		return 10
	}
}
