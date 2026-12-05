package feature_test

import (
	"testing"

	laravel "go.laravel.com"

	"app/database/factories"
	"app/models"
	"app/tests"
)

func TestTheWelcomePageRenders(t *testing.T) {
	client := tests.New(t)

	client.Get("/").
		AssertOK().
		AssertInertia("Welcome").
		AssertProp("laravelVersion", laravel.Version)
}

func TestTheWelcomePageIncludesOnlyActiveServices(t *testing.T) {
	client := tests.New(t)

	client.Create(factories.Service, func(s *models.Service) {
		s.Title = "Web Application Development"
		s.Description = "Scalable web systems"
		s.IsActive = true
	})
	client.Create(factories.Service, func(s *models.Service) {
		s.Title = "Hidden Legacy Service"
		s.Description = "Not shown publicly"
		s.IsActive = false
	})

	client.Get("/").
		AssertOK().
		AssertInertia("Welcome").
		AssertProp("services.0.title", "Web Application Development").
		AssertPropMissing("services.1")
}
