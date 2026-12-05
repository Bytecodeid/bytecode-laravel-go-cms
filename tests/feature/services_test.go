package feature_test

import (
	"testing"

	"app/database/factories"
	"app/models"
	"app/tests"
)

func TestGuestsCannotAccessServicesIndex(t *testing.T) {
	client := tests.New(t)

	client.Get("/admin/services").AssertRedirect("/login")
}

func TestAdminsCanSearchSortAndPaginateServices(t *testing.T) {
	client := tests.New(t)
	admin := client.Create(factories.User)

	client.Create(factories.Service, func(s *models.Service) {
		s.Title = "Cloud Infrastructure"
		s.Description = "Kubernetes and cloud architecture"
	})
	client.Create(factories.Service, func(s *models.Service) {
		s.Title = "Alpha Mobile App"
		s.Description = "iOS and Android development"
	})
	client.Create(factories.Service, func(s *models.Service) {
		s.Title = "Beta Web Portal"
		s.Description = "Custom web applications"
	})

	client.ActingAs(&admin).
		Get("/admin/services?sort=title&dir=asc&per_page=25").
		AssertOK().
		AssertInertia("admin/services/Index").
		AssertProp("services.total", 3).
		AssertProp("services.per_page", 25).
		AssertProp("services.data.0.title", "Alpha Mobile App").
		AssertProp("services.data.1.title", "Beta Web Portal").
		AssertProp("filters.sort", "title").
		AssertProp("filters.dir", "asc")

	client.ActingAs(&admin).
		Get("/admin/services?search=Kubernetes&sort=invalid_column&per_page=999").
		AssertOK().
		AssertInertia("admin/services/Index").
		AssertProp("services.total", 1).
		AssertProp("services.per_page", 10).
		AssertProp("services.data.0.title", "Cloud Infrastructure").
		AssertProp("filters.sort", "id")

	client.Create(factories.Service, func(s *models.Service) {
		s.Title = "Inactive Legacy Service"
		s.Description = "Deprecated"
		s.IsActive = false
	})

	client.ActingAs(&admin).
		Get("/admin/services?status=inactive").
		AssertOK().
		AssertInertia("admin/services/Index").
		AssertProp("services.total", 1).
		AssertProp("services.data.0.title", "Inactive Legacy Service").
		AssertProp("filters.status", "inactive")
}
