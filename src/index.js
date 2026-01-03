const original = {
  name: "Manoj",
  address: {
    city: "Bangalore",
  },
};

const deepCopy = JSON.parse(JSON.stringify(original));

deepCopy.address.city = "Chennai";

console.log(original.address.city);
