package services

import (
	"net/url"
	"strconv"

	"go.laravel.com/inertia"
	"go.laravel.com/model"
	"go.laravel.com/validation"
	"go.laravel.com/validation/rule"
	"go.laravel.com/web"

	"app/models"
)

type ServiceFilters struct {
	Search  string `json:"search"`
	Status  string `json:"status"`
	Sort    string `json:"sort"`
	Dir     string `json:"dir"`
	PerPage int    `json:"per_page"`
}

type ServiceForm struct {
	Title       string `json:"title"`
	Description string `json:"description"`
	IsActive    bool   `json:"is_active"`
}

func (f *ServiceForm) Rules() validation.Rules {
	return validation.For(f,
		rule.Field(&f.Title, rule.Required, rule.Max(255)),
		rule.Field(&f.Description, rule.Required),
	)
}

func Index(r *web.Request) *web.Response {
	var filters ServiceFilters
	if err := r.QueryInto(&filters); err != nil {
		return web.Fail(err)
	}

	filters.Status = normalizeStatus(filters.Status)
	filters.Sort = normalizeSort(filters.Sort)
	filters.Dir = normalizeDir(filters.Dir)
	filters.PerPage = normalizePerPage(filters.PerPage)

	query := model.Query[models.Service]().
		When(filters.Search != "", func(q *model.Builder[models.Service]) *model.Builder[models.Service] {
			pattern := "%" + filters.Search + "%"
			return q.WhereGroup(func(q *model.Builder[models.Service]) *model.Builder[models.Service] {
				return q.WhereLike("title", pattern, false).OrWhereLike("description", pattern, false)
			})
		}).
		When(filters.Status == "active", func(q *model.Builder[models.Service]) *model.Builder[models.Service] {
			return q.WhereEq("is_active", true)
		}).
		When(filters.Status == "inactive", func(q *model.Builder[models.Service]) *model.Builder[models.Service] {
			return q.WhereEq("is_active", false)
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

	items, err := query.Paginate(r, r.Page(filters.PerPage))
	if err != nil {
		return web.Fail(err)
	}

	return inertia.Render("admin/services/Index", inertia.Props{
		"services": items.Appends(url.Values{
			"search":   {filters.Search},
			"status":   {filters.Status},
			"sort":     {filters.Sort},
			"dir":      {filters.Dir},
			"per_page": {strconv.Itoa(filters.PerPage)},
		}),
		"filters": filters,
	})
}

func Create(r *web.Request) *web.Response {
	return inertia.Render("admin/services/Create", nil)
}

func Store(r *web.Request) *web.Response {
	form, err := r.Validate[ServiceForm]()
	if err != nil {
		return web.Fail(err)
	}

	service := models.Service{
		Title:       form.Title,
		Description: form.Description,
		IsActive:    form.IsActive,
	}

	if err := model.Create(r, &service); err != nil {
		return web.Fail(err)
	}

	r.Session().Flash("status", "Layanan berhasil ditambahkan.")

	return web.RedirectRoute("admin.services.index")
}

func Edit(r *web.Request) *web.Response {
	service, err := model.FromRoute[models.Service](r, "service")
	if err != nil {
		return web.Fail(err)
	}

	return inertia.Render("admin/services/Edit",
		inertia.Props{
			"service": service,
		})
}

func Update(r *web.Request) *web.Response {
	service, err := model.FromRoute[models.Service](r, "service")
	if err != nil {
		return web.Fail(err)
	}

	form, err := r.Validate[ServiceForm]()
	if err != nil {
		return web.Fail(err)
	}

	service.Title = form.Title
	service.Description = form.Description
	service.IsActive = form.IsActive
	if err := model.Save(r, &service); err != nil {
		return web.Fail(err)
	}

	r.Session().Flash("status", "Layanan berhasil diperbarui.")

	return web.RedirectRoute("admin.services.index")
}

func Destroy(r *web.Request) *web.Response {
	service, err := model.FromRoute[models.Service](r, "service")
	if err != nil {
		return web.Fail(err)
	}

	if err := model.Delete(r, &service); err != nil {
		return web.Fail(err)
	}

	r.Session().Flash("status", "Layanan berhasil dihapus.")

	return web.RedirectRoute("admin.services.index")
}

func normalizeStatus(status string) string {
	switch status {
	case "active", "inactive":
		return status
	default:
		return ""
	}
}

func normalizeSort(sort string) string {
	switch sort {
	case "title", "is_active", "created_at", "id":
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
