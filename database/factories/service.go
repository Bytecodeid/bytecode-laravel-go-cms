package factories

import (
	"go.laravel.com/factory"

	"app/models"
)

var Service = factory.New(func(fake *factory.Faker) models.Service {
	return models.Service{
		Title:       fake.Sentence(),
		Description: fake.Paragraph(),
		IsActive:    true,
	}
})
