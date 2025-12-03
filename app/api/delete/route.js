const { getClient } = require("@/lib/cassandra");
const cassandra = require("cassandra-driver");

export async function POST(request) {
	try {
		const { id, created_at } = await request.json();

		if (!id || !created_at) {
			return Response.json(
				{ error: "ID and timestamp are required" },
				{ status: 400 }
			);
		}

		const client = await getClient();

		const deleteQuery = `
      DELETE FROM dynamic_table
      WHERE id = ? AND created_at = ?
    `;

		const uuid = cassandra.types.Uuid.fromString(id);
		const timestamp = new Date(created_at);

		await client.execute(deleteQuery, [uuid, timestamp], {
			prepare: true
		});

		return Response.json({
			success: true,
			message: "Row deleted successfully"
		});
	} catch (error) {
		console.error("Delete error:", error);
		return Response.json({ error: error.message }, { status: 500 });
	}
}
