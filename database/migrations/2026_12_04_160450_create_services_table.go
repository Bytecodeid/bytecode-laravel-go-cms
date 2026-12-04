package migrations

import (
	"context"

	"go.laravel.com/schema"
)

func createServicesTable(ctx context.Context) error {
	return schema.Create(ctx, "services", func(table *schema.Blueprint) {
		table.ID()
		table.String("title")
		table.Text("description")
		table.Boolean("is_active").Default(true)
		table.Timestamps()
	})
}
