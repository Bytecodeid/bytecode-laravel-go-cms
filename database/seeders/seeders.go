package seeders

import (
	"context"

	"go.laravel.com/hash"

	laravel "go.laravel.com"

	"app/database/factories"
	"app/models"
)

var All = []laravel.Seeder{
	{Name: "database", Run: database},
}

func database(ctx context.Context) error {
	// _, err := factories.User.CreateMany(ctx, 10)
	password, err := hash.Make(ctx, "password123")
	if err != nil {
		return err
	}

	_, err = factories.User.Create(ctx, func(user *models.User) {
		user.Name = "Admin"
		user.Email = "admin@bytecode.id"
		user.Password = password
	})

	return err
}
