import { calculateDistance } from "services/distances-calculator-service";

describe("Distance calculator service unit testing", () => {
  it("should calculate distance with Haversine and round the final value", () => {
    const origin = { lat: 0, long: 0 };
    const destination = { lat: 0, long: 1 };

    const distance = calculateDistance(origin, destination);

    expect(distance).toBe(111);
  });

  it("should calculate distance in miles when isMiles is true", () => {
    const origin = { lat: 0, long: 0 };
    const destination = { lat: 0, long: 1 };

    const distanceInMiles = calculateDistance(origin, destination, true);

    expect(distanceInMiles).toBe(69);
  });
});
