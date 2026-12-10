import { Router } from "express"
import { models } from "./models.js"

// config
const app = Router()

// routes
app.get("/getCollections", async function (req, res, next) {
    try {
        const data = await models.getCollections()
        res.send(data)
    }
    catch (err) {
        next(err) // err contiene l'errore impostato dal models
    }
})

//servizio 1: inviaRichiesta("GET", "/unicorns", {filters})
app.get("/:collection", async function (req, res, next) {
    const collectionName = req.params.collection;
    const filters = req.query;

    try {
        const data = await models.getData(collectionName, filters)
        res.send(data)
    }
    catch (err) {
        next(err) // err contiene l'errore impostato dal models
    }
})

//servizio 2: inviaRichiesta("GET", "/unicorns/id"})
app.get("/:collection/:id", async function (req, res, next) {
    const collectionName = req.params.collection;
    const id = req.params.id;

    try {
        const data = await models.getDataById(collectionName, id);
        res.send(data);
    }
    catch (err) {
        next(err);
    }
})

//Servizio 3: inviaRichiesta("POST", "/unicorns", {newUnicorn});
app.post("/:collection", async (req, res, next) => {
    let collectionName = req.params.collection;
    const newRecord = req.body;

    try {
        const results = await models.insertData(collectionName, newRecord);
        res.send(results);
    }
    catch (err) {
        next(err);
    }

})

//Servizio 4: inviaRichiesta("DELETE", "/unicorns/_id");
app.delete("/:collection/:id", async (req, res, next) => {
    let collectionName = req.params.collection;
    const id = req.params.id;
    try {
        const results = await models.deleteDataById(collectionName, id);
        res.send(results);
    }
    catch (err) {
        next(err);
    }
});

//Servizio 5: inviaRichiesta("DELETE", "/unicorns, filters");
app.delete("/:collection", async (req, res, next) => {
    let collectionName = req.params.collection;
    let filters = req.body;
    try {
        const results = await models.deleteData(collectionName, filters);
        res.send(results);
    }
    catch (err) {
        next(err);
    }
});

//Servizio 6: inviaRichiesta("PATCH", "/unicorns/id", {fieldsToUpdate} );
app.patch("/:collection/:id", async (req, res, next) => {
    let collectionName = req.params.collection;
    let id = req.params.id;
    let fieldsToUpdate = req.body;

    try {
        const results = await models.patchDataById(collectionName, id, fieldsToUpdate);
        res.send(results);
    }
    catch (err) {
        next(err);
    }
});
//Servizio 7: inviaRichiesta("PUT", "/unicorns/id", {mongoActions});
app.put("/:collection/:id", async (req, res, next) => {
    let collectionName = req.params.collection;
    let id = req.params.id;
    let action = req.body;
    try {
        const results = await models.putDataById(collectionName, id, action);
        res.send(results);
    }
    catch (err) {
        next(err);
    }
})
//Servizio 8: inviaRichiesta("PUT", "/unicorns/", {"filter":{filters}, "action":{mongoActions}})
app.put("/:collection/", async (req, res, next) => {
    let collectionName = req.params.collection;
    const filter = req.body.filter; 
    const action = req.body.action;
    try {
        const results = await models.putData(collectionName, filter, action);
        res.send(results);
    }
    catch (err) {
        next(err);
    }
})

export default app