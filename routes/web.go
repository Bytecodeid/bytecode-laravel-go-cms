package routes

import (
	"net/http"

	"go.laravel.com/auth"
	"go.laravel.com/config"
	"go.laravel.com/routing"
	"go.laravel.com/web"

	"app/handlers/dashboard"
	"app/handlers/passwords"
	"app/handlers/services"
	"app/handlers/session"
	"app/handlers/users"
	"app/handlers/welcome"
)

func Web(route *routing.Router, cfg *config.Config) {
	route.Get("/", welcome.Show)

	route.Middleware(auth.RedirectIfAuthenticated{}).Group(func(route *routing.Router) {
		route.Get("/login", session.Create).Name("login")
		route.Post("/login", session.Store)

		route.Get("/forgot-password", passwords.Create).Name("password.request")
		route.Post("/forgot-password", passwords.Store).Name("password.email")
		route.Get("/reset-password/{token}", passwords.Edit).Name("password.reset")
		route.Post("/reset-password", passwords.Update).Name("password.update")
	})

	route.Middleware(auth.Authenticate{}).Group(func(route *routing.Router) {
		route.Get("/admin", dashboard.Show).Name("dashboard")
		route.Post("/logout", session.Destroy).Name("logout")

		admin := route.Prefix("/admin").Name("admin.")
		admin.Resource("services", routing.Resource{
			Index:   services.Index,
			Create:  services.Create,
			Store:   services.Store,
			Edit:    services.Edit,
			Update:  services.Update,
			Destroy: services.Destroy,
		})
		admin.Resource("users", routing.Resource{
			Index:   users.Index,
			Create:  users.Create,
			Store:   users.Store,
			Edit:    users.Edit,
			Update:  users.Update,
			Destroy: users.Destroy,
		})
	})

	route.Fallback(func(*web.Request) *web.Response {
		return web.Abort(http.StatusNotFound)
	})
}
