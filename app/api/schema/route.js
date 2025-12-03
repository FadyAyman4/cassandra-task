const { getClient } = require("@/lib/cassandra");

export async function GET() {
	try {
		const client = await getClient();

		const result = await client.execute(`
      SELECT column_name 
      FROM system_schema.columns 
      WHERE keyspace_name = 'crud_keyspace' 
      AND table_name = 'dynamic_table'
    `);

		const columns = result.rows
			.map((row) => row.column_name)
			.filter((col) => col !== "id" && col !== "created_at");

		return Response.json({
			success: true,
			columns: columns
		});
	} catch (error) {
		console.error("Schema error:", error);
		return Response.json(
			{ error: error.message, columns: [] },
			{ status: 500 }
		);
	}
}
