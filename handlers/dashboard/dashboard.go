package dashboard

import (
	laravel "go.laravel.com"
	"go.laravel.com/inertia"
	"go.laravel.com/model"
	"go.laravel.com/web"

	"app/models"
)

func Show(r *web.Request) *web.Response {
	totalUsers, err := model.Query[models.User]().Count(r)
	if err != nil {
		return web.Fail(err)
	}

	totalServices, err := model.Query[models.Service]().Count(r)
	if err != nil {
		return web.Fail(err)
	}

	activeServices, err := model.Query[models.Service]().WhereEq("is_active", true).Count(r)
	if err != nil {
		return web.Fail(err)
	}

	recentUsers, err := model.Query[models.User]().OrderByDesc("id").Limit(5).Get(r)
	if err != nil {
		return web.Fail(err)
	}

	recentServices, err := model.Query[models.Service]().OrderByDesc("id").Limit(5).Get(r)
	if err != nil {
		return web.Fail(err)
	}

	return inertia.Render("admin/Dashboard", inertia.Props{
		"stats": map[string]any{
			"totalUsers":     totalUsers,
			"totalServices":  totalServices,
			"activeServices": activeServices,
			"laravelVersion": laravel.Version,
		},
		"recentUsers":    recentUsers,
		"recentServices": recentServices,
	})
}
