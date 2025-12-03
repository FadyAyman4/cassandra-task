const cassandra = require("cassandra-driver");

let client = null;

async function getClient() {
	if (client) {
		return client;
	}

	client = new cassandra.Client({
		contactPoints: ["127.0.0.1"],
		localDataCenter: "datacenter1",
		keyspace: "crud_keyspace"
	});

	try {
		await client.connect();
		console.log("Connected to Cassandra");

		// Create keyspace if it doesn't exist
		await client.execute(`
      CREATE KEYSPACE IF NOT EXISTS crud_keyspace 
      WITH replication = {'class': 'SimpleStrategy', 'replication_factor': 1}
    `);

		// Use the keyspace
		await client.execute("USE crud_keyspace");

		return client;
	} catch (error) {
		console.error("Cassandra connection error:", error);
		client = null;
		throw error;
	}
}

async function closeClient() {
	if (client) {
		await client.shutdown();
		client = null;
	}
}

module.exports = { getClient, closeClient };
