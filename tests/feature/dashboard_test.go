package feature_test

import (
	"testing"

	"app/database/factories"
	"app/models"
	"app/tests"
)

func TestGuestsAreRedirectedFromAdminDashboard(t *testing.T) {
	client := tests.New(t)

	client.Get("/admin").AssertRedirect("/login")
}

func TestAuthenticatedUsersCanViewDashboardStats(t *testing.T) {
	client := tests.New(t)
	admin := client.Create(factories.User)
	client.Create(factories.User)
	client.Create(factories.Service)
	client.Create(factories.Service, func(s *models.Service) {
		s.IsActive = false
	})

	client.ActingAs(&admin).
		Get("/admin").
		AssertOK().
		AssertInertia("admin/Dashboard").
		AssertProp("stats.totalUsers", 2).
		AssertProp("stats.totalServices", 2).
		AssertProp("stats.activeServices", 1)
}
