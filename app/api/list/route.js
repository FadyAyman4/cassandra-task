const { getClient } = require("@/lib/cassandra");

export async function GET() {
	try {
		const client = await getClient();

		const result = await client.execute("SELECT * FROM dynamic_table");

		const rows = result.rows.map((row) => ({
			id: row.id?.toString(),
			created_at: row.created_at?.toISOString(),
			...Object.fromEntries(
				Object.entries(row).filter(
					([key]) => key !== "id" && key !== "created_at"
				)
			)
		}));

		return Response.json({
			success: true,
			data: rows
		});
	} catch (error) {
		console.error("List error:", error);
		return Response.json({ error: error.message, data: [] }, { status: 500 });
	}
}
