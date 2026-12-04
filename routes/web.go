package routes

import (
	"net/http"

	"go.laravel.com/auth"
	"go.laravel.com/config"
	"go.laravel.com/routing"
	"go.laravel.com/web"

	"app/handlers/dashboard"
	"app/handlers/services"
	"app/handlers/session"
	"app/handlers/welcome"
)

func Web(route *routing.Router, cfg *config.Config) {
	route.Get("/", welcome.Show)

	route.Middleware(auth.RedirectIfAuthenticated{}).Group(func(route *routing.Router) {
		route.Get("/login", session.Create).Name("login")
		route.Post("/login", session.Store)
	})

	route.Middleware(auth.Authenticate{}).Group(func(route *routing.Router) {
		route.Get("/admin", dashboard.Show).Name("dashboard")
		route.Post("/logout", session.Destroy)

		route.Prefix("/admin").Name("admin.").Resource("services", routing.Resource{
			Index:   services.Index,
			Create:  services.Create,
			Store:   services.Store,
			Edit:    services.Edit,
			Update:  services.Update,
			Destroy: services.Destroy,
		})
	})

	route.Fallback(func(*web.Request) *web.Response {
		return web.Abort(http.StatusNotFound)
	})
}
