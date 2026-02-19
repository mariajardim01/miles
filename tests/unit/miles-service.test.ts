import * as milesControllers from "repositories/miles-repository"
import { faker } from '@faker-js/faker';
import { generateMilesForTrip , getMilesFromCode} from "services/miles-service";
import { AffiliateStatus, ServiceClass } from "protocols";
import * as calculateMilesService from "services/miles-calculator-service";
import prisma from "database";


beforeEach(()=> {
    jest.clearAllMocks();
    jest.resetAllMocks();
    prisma.miles.deleteMany();
})

describe("Miles service Unit Testing", () => {
        
    it("shloud return an rejects of conflict", () =>{

        jest.spyOn(milesControllers, "findMiles").mockResolvedValueOnce({
            id: faker.number.int(),
            code: faker.string.uuid(),
            miles: faker.number.int(),
        })

        const promise = generateMilesForTrip({
            code: "1234",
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
                            affiliate: AffiliateStatus.BRONZE,
                            date: faker.date.soon().toISOString()
            
        })

        expect(promise).rejects.toEqual({
            type: "conflict",
            message: `Miles already registered for code 1234`
        })

    })

    it("success, should return the miles", async () => {
        
        const miles =  faker.number.int()
        
        jest.spyOn(milesControllers, "findMiles").mockResolvedValueOnce(null)
        jest.spyOn(milesControllers, "saveMiles").mockResolvedValueOnce(null)

        jest.spyOn(calculateMilesService, "calculateMiles").mockImplementationOnce(():number => {
            return miles
        })
        
        const promise = await generateMilesForTrip({
            code: "1234",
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
                            affiliate: AffiliateStatus.BRONZE,
                            date: faker.date.soon().toISOString()
            
        })

        expect(promise).toEqual(miles)
        
})
it("error, should not found  miles by code", () => {
        
        jest.spyOn(milesControllers, "findMiles").mockResolvedValueOnce(null)

        
        const promise = getMilesFromCode("1234")

        expect(promise).rejects.toEqual({
            type: "not_found",
            message: `Miles not found for code 1234`
        })
        
})

it("success, should return  miles by code", async () => {
        
        const payload = {
        id:  faker.number.int(),
        miles: faker.number.int(),
        code: faker.string.uuid(),}

        jest.spyOn(milesControllers, "findMiles").mockResolvedValueOnce(payload)

        
        const promise = await getMilesFromCode("1234")

        expect(promise).toEqual(payload)
        
})
})
