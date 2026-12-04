package services

import (
	"app/models"

	"go.laravel.com/inertia"
	"go.laravel.com/model"
	"go.laravel.com/validation"
	"go.laravel.com/validation/rule"
	"go.laravel.com/web"
)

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
	items, err := model.Query[models.Service]().OrderByDesc("id").Get(r)
	if err != nil {
		return web.Fail(err)
	}

	return inertia.Render("admin/services/Index",
		inertia.Props{
			"services": items,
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

	r.Session().Flash("status", "Services successfully created")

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
