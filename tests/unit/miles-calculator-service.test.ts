import prisma from "database";
import * as milesRepository from "services/miles-calculator-service"
import { faker } from '@faker-js/faker';
import * as distanceCalculatorService from "services/distances-calculator-service";
import { AffiliateStatus, ServiceClass } from "protocols";

beforeEach(() => {
    jest.clearAllMocks();
    jest.resetAllMocks();
})

describe("Miles caculator service Unit Testing", () => {
//shouldn't depend on any other dependency

        it("it should return 0 miles, cause the trip is already being paid by myles", async () => {

            const distance = faker.number.int()

            jest.spyOn(distanceCalculatorService, "calculateDistance").mockImplementationOnce(():number => {
                return distance
            });

        
            const miles = milesRepository.calculateMiles({
                code: faker.string.uuid(),
                origin: {
                    lat: faker.number.int(),
                    long: faker.number.int(),
                },
                destination: {
                    lat: faker.number.int(),
                    long: faker.number.int(),
                },
                miles: true,
                plane: faker.string.alpha(),
                service: ServiceClass.ECONOMIC,
                affiliate:AffiliateStatus.BRONZE,
                date: faker.date.soon().toISOString()



            })

            expect(miles).toBe(0)
           
    })
        it("it should return the distance miles, cause it doesn't has any beneficit", async () => {

            const distance = 100000

            jest.spyOn(distanceCalculatorService, "calculateDistance").mockImplementationOnce(():number => {
                return distance
            });

        
            const miles = milesRepository.calculateMiles({
                code: faker.string.uuid(),
                origin: {
                    lat: faker.number.int(),
                    long: faker.number.int(),
                },
                destination: {
                    lat: faker.number.int(),
                    long: faker.number.int(),
                },
                miles: false,
                plane: faker.string.alpha(),
                service: ServiceClass.ECONOMIC,
                affiliate:AffiliateStatus.BRONZE,
                date: "2020-01-01T00:00:00.000Z"



            })

            expect(miles).toBe(distance)
           
    })
        it("it should return the distance miles + 25%, cause it has ECONOMIC_PREMIUM class", async () => {

            const distance = 100000

            jest.spyOn(distanceCalculatorService, "calculateDistance").mockImplementationOnce(():number => {
                return distance
            });

        
            const miles = milesRepository.calculateMiles({
                code: faker.string.uuid(),
                origin: {
                    lat: faker.number.int(),
                    long: faker.number.int(),
                },
                destination: {
                    lat: faker.number.int(),
                    long: faker.number.int(),
                },
                miles: false,
                plane: faker.string.alpha(),
                service: ServiceClass.ECONOMIC_PREMIUM,
                affiliate:AffiliateStatus.BRONZE,
                date: "2020-01-01T00:00:00.000Z"



            })

            expect(miles).toBe(125000)
           
    })
        it("it should return the distance miles + 25%, cause it has GOLD status", async () => {

            const distance = 100000

            jest.spyOn(distanceCalculatorService, "calculateDistance").mockImplementationOnce(():number => {
                return distance
            });

        
            const miles = milesRepository.calculateMiles({
                code: faker.string.uuid(),
                origin: {
                    lat: faker.number.int(),
                    long: faker.number.int(),
                },
                destination: {
                    lat: faker.number.int(),
                    long: faker.number.int(),
                },
                miles: false,
                plane: faker.string.alpha(),
                service: ServiceClass.ECONOMIC,
                affiliate:AffiliateStatus.GOLD,
                date: "2020-01-01T00:00:00.000Z"



            })

            expect(miles).toBe(125000)
           
    })
        it("it should return the distance miles + 10%, cause it's in may status", async () => {

            const distance = 100000

            jest.spyOn(distanceCalculatorService, "calculateDistance").mockImplementationOnce(():number => {
                return distance
            });

        
            const miles = milesRepository.calculateMiles({
                code: faker.string.uuid(),
                origin: {
                    lat: faker.number.int(),
                    long: faker.number.int(),
                },
                destination: {
                    lat: faker.number.int(),
                    long: faker.number.int(),
                },
                miles: false,
                plane: faker.string.alpha(),
                service: ServiceClass.ECONOMIC,
                affiliate:AffiliateStatus.BRONZE,
                date: "2020-05-05"



            })

            expect(miles).toBe(110000)
           
    })
})