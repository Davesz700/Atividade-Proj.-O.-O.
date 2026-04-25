import { University } from "./university.js";
import { PCD } from "./pcd.js";
import { Model } from "./model.js";

// Create a Model with 3 different sensors
const model = new Model(["humidity", "ph", "temperature"]);

// Create 3 PCDs (sensors)
const humiditySensor = new PCD(model, "humidity");
const phSensor = new PCD(model, "ph");
const temperatureSensor = new PCD(model, "temperature");

// Create 3 Universities
const uni1 = new University("USP", humiditySensor);
const uni2 = new University("UNICAMP", phSensor);
const uni3 = new University("UNESP", temperatureSensor);

// Subscribe universities to their respective sensors
model.subscribe("humidity", uni1);
model.subscribe("ph", uni2);
model.subscribe("temperature", uni3);

console.log("\n=== Testing Humidity Sensor (USP) ===");
humiditySensor.setValue(45);
humiditySensor.setValue(60);

console.log("\n=== Testing pH Sensor (UNICAMP) ===");
phSensor.setValue(7.0);
phSensor.setValue(6.5);

console.log("\n=== Testing Temperature Sensor (UNESP) ===");
temperatureSensor.setValue(25);
temperatureSensor.setValue(30);

console.log("\n=== All tests completed! ===");