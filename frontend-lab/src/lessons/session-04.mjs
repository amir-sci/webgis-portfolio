function parseCoordinate(value, min, max, label) {

    if (typeof value !== "string" &&
        typeof value !== "number") {

        return {
            valid: false,
            error: `${label} must be a string or number`
        };
    }

    if (typeof value === "string" &&
        value.trim() === "") {

        return {
            valid: false,
            error: `${label} cannot be empty`
        };
    }

    const number = Number(value);

    if (!Number.isFinite(number)) {

        return {
            valid: false,
            error: `${label} must be a valid number`
        };
    }

    if (number < min || number > max) {

        return {
            valid: false,
            error: `${label} must be between ${min} and ${max}`
        };
    }

    return {
        valid: true,
        value: number
    };
}


function validateCoordinates(latitude, longitude) {

    const lat = parseCoordinate(
        latitude,
        -90,
        90,
        "Latitude"
    );

    const lon = parseCoordinate(
        longitude,
        -180,
        180,
        "Longitude"
    );

    if (!lat.valid || !lon.valid) {

        return {
            valid: false,
            errors: [
                ...(!lat.valid ? [lat.error] : []),
                ...(!lon.valid ? [lon.error] : [])
            ]
        };
    }

    return {
        valid: true,
        latitude: lat.value,
        longitude: lon.value
    };
}


const result = validateCoordinates("38.08", "46.29");

console.log(result);


if (result.valid) {

    const feature = {
        type: "Feature",

        geometry: {
            type: "Point",
            coordinates: [
                result.longitude,
                result.latitude
            ]
        },

        properties: {
            source: "manual",
            validated: true
        }
    };

    console.log(JSON.stringify(feature, null, 2));
}