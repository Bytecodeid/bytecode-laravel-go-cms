package welcome

import (
	laravel "go.laravel.com"
	"go.laravel.com/inertia"
	"go.laravel.com/model"
	"go.laravel.com/web"

	"app/models"
)

func Show(r *web.Request) *web.Response {
	services, err := model.Query[models.Service]().
		WhereEq("is_active", true).
		OrderBy("id").
		Get(r)
	if err != nil {
		return web.Fail(err)
	}
	if services == nil {
		services = []models.Service{}
	}

	return inertia.Render("Welcome", inertia.Props{
		"laravelVersion": laravel.Version,
		"services":       services,
	})
}
