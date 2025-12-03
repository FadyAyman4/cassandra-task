const { getClient } = require("@/lib/cassandra");
const cassandra = require("cassandra-driver");

export async function POST(request) {
	try {
		const { id, created_at, columnToUpdate, newValue } = await request.json();

		if (!id || !created_at || !columnToUpdate || !newValue) {
			return Response.json(
				{ error: "All fields are required" },
				{ status: 400 }
			);
		}

		const client = await getClient();

		const updateQuery = `
      UPDATE dynamic_table
      SET ${columnToUpdate} = ?
      WHERE id = ? AND created_at = ?
    `;

		const uuid = cassandra.types.Uuid.fromString(id);
		const timestamp = new Date(created_at);

		await client.execute(updateQuery, [newValue, uuid, timestamp], {
			prepare: true
		});

		return Response.json({
			success: true,
			message: "Row updated successfully"
		});
	} catch (error) {
		console.error("Update error:", error);
		return Response.json({ error: error.message }, { status: 500 });
	}
}
