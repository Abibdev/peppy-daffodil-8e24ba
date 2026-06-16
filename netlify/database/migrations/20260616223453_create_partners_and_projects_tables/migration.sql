CREATE TABLE "partners" (
	"id" serial PRIMARY KEY,
	"name" text NOT NULL,
	"type" text DEFAULT 'ong' NOT NULL,
	"logo" text DEFAULT '' NOT NULL,
	"website" text DEFAULT '' NOT NULL,
	"description" text DEFAULT '' NOT NULL,
	"active" boolean DEFAULT true NOT NULL,
	"created_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "projects" (
	"id" serial PRIMARY KEY,
	"name" text NOT NULL,
	"sector" text NOT NULL,
	"status" text DEFAULT 'en_cours' NOT NULL,
	"department" text NOT NULL,
	"description" text DEFAULT '' NOT NULL,
	"budget" real DEFAULT 0 NOT NULL,
	"budget_spent" real DEFAULT 0 NOT NULL,
	"beneficiaries" integer DEFAULT 0 NOT NULL,
	"latitude" real,
	"longitude" real,
	"start_date" text,
	"end_date" text,
	"partner" text DEFAULT '' NOT NULL,
	"created_at" timestamp DEFAULT now(),
	"updated_at" timestamp DEFAULT now()
);
