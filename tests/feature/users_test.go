package feature_test

import (
	"fmt"
	"net/url"
	"testing"

	"go.laravel.com/db"

	"app/database/factories"
	"app/models"
	"app/tests"
)

func TestGuestsCannotAccessUsersManagement(t *testing.T) {
	client := tests.New(t)

	client.Get("/admin/users").AssertRedirect("/login")
	client.Post("/admin/users", nil).AssertRedirect("/login")
}

func TestAdminsCanListAndSearchUsers(t *testing.T) {
	client := tests.New(t)
	admin := client.Create(factories.User, func(u *models.User) {
		u.Name = "Budi Santoso"
		u.Email = "budi@bytecode.id"
	})
	client.Create(factories.User, func(u *models.User) {
		u.Name = "Siti Rahma"
		u.Email = "siti@bytecode.id"
	})

	client.ActingAs(&admin).
		Get("/admin/users?search=Siti").
		AssertOK().
		AssertInertia("admin/users/Index").
		AssertProp("users.total", 1).
		AssertProp("users.data.0.email", "siti@bytecode.id")

	client.ActingAs(&admin).
		Get("/admin/users?sort=name&dir=asc&per_page=25").
		AssertOK().
		AssertInertia("admin/users/Index").
		AssertProp("users.per_page", 25).
		AssertProp("users.data.0.name", "Budi Santoso").
		AssertProp("users.data.1.name", "Siti Rahma").
		AssertProp("filters.sort", "name").
		AssertProp("filters.dir", "asc")
}

func TestAdminsCanCreateAUser(t *testing.T) {
	client := tests.New(t)
	admin := client.Create(factories.User)

	client.ActingAs(&admin).
		From("/admin/users/create").
		Post("/admin/users", url.Values{
			"name":                  {""},
			"email":                 {"invalid-email"},
			"password":              {"short"},
			"password_confirmation": {"mismatch"},
		}).
		AssertRedirectBackWithErrors("name", "email", "password")

	client.ActingAs(&admin).
		Post("/admin/users", url.Values{
			"name":                  {"Andi Wijaya"},
			"email":                 {"Andi@Bytecode.id"},
			"password":              {"password123"},
			"password_confirmation": {"password123"},
		}).
		AssertRedirect("/admin/users")

	client.AssertDatabaseHas("users", db.Values{
		"name":  "Andi Wijaya",
		"email": "andi@bytecode.id",
	})
}

func TestAdminsCanUpdateAUser(t *testing.T) {
	client := tests.New(t)
	admin := client.Create(factories.User)
	target := client.Create(factories.User, func(u *models.User) {
		u.Name = "Old Name"
		u.Email = "old@bytecode.id"
	})

	client.ActingAs(&admin).
		Put(fmt.Sprintf("/admin/users/%d", target.ID), url.Values{
			"name":                  {"Updated Name"},
			"email":                 {"old@bytecode.id"},
			"password":              {""},
			"password_confirmation": {""},
		}).
		AssertRedirect("/admin/users")

	client.AssertDatabaseHas("users", db.Values{
		"id":    target.ID,
		"name":  "Updated Name",
		"email": "old@bytecode.id",
	})
}

func TestAdminsCanDeleteAnotherUserButNotThemselves(t *testing.T) {
	client := tests.New(t)
	admin := client.Create(factories.User)
	other := client.Create(factories.User)

	client.ActingAs(&admin).
		Delete(fmt.Sprintf("/admin/users/%d", admin.ID)).
		AssertForbidden()
	client.AssertModelExists(&admin)

	client.ActingAs(&admin).
		Delete(fmt.Sprintf("/admin/users/%d", other.ID)).
		AssertRedirect("/admin/users")
	client.AssertModelMissing(&other)
}
