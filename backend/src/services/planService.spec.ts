import { expectedNoFiltersFirstPage, expectedNoFiltersSecondPage, expectedNoFiltersThirdPage, expectedWithFiltersFirstPage, expectedWithFiltersSecondPage, samplePlans } from "./mocks";
import { searchPlans, recommendPlans, RecommendationCriteria, filterMaxPrice, filterMinSpeed, applyPlanFilters } from "./planService";

describe('testing planService', () => {
    describe('testing searchPlans function', () => {

        it('should return the plans on expected order and pagination with no filters', () => {
            const firstPage =  searchPlans({}, 1, 5)
            const secondPage =  searchPlans({}, 2, 5)
            const thirdPage =  searchPlans({}, 3, 5)

            expect(firstPage.plans).toStrictEqual(expectedNoFiltersFirstPage)
            expect(secondPage.plans).toStrictEqual(expectedNoFiltersSecondPage)
            expect(thirdPage.plans).toStrictEqual(expectedNoFiltersThirdPage)
        });

        it('should return the plans on expected order and pagination with filters', () => {
            const firstPage =  searchPlans({city: "São Paulo", operator: "Vivo"}, 1, 5)
            const secondPage =  searchPlans({city: "São Paulo", operator: "Vivo"}, 2, 5)

            expect(firstPage.plans).toStrictEqual(expectedWithFiltersFirstPage)
            expect(secondPage.plans).toStrictEqual(expectedWithFiltersSecondPage)
        });
    });

    describe("testing recommendPlans", () => {
        it("should return empty result when no plans match the city", () => {
            const criteria: RecommendationCriteria = {
            city: "CidadeInexistente",
            profile: "Gamer",
            };

            const res = recommendPlans(criteria);
            expect(res.plans).toHaveLength(0);
            expect(res.bestPlan).toBeUndefined();
        });

        it("should filters by operator and city (single plan)", () => {
            const criteria: RecommendationCriteria = {
            city: "São Paulo",
            operator: "Claro",
            profile: "Gamer",
            };

            const res = recommendPlans(criteria);
            expect(res.plans.length).toBeGreaterThanOrEqual(1);
            expect(res.plans.every((p) => p.operator === "Claro" && p.city === "São Paulo")).toBe(true);
            expect(res.bestPlan).toBeDefined();
            expect(res.bestPlan!.operator).toBe("Claro");
            expect(res.bestPlan!.city).toBe("São Paulo");
        });

        it("should applies budget filter and picks best plan within budget for Gamer", () => {
            const criteria: RecommendationCriteria = {
            city: "São Paulo",
            budget: 100,
            profile: "Gamer",
            };

            const res = recommendPlans(criteria);
            expect(res.plans.length).toBeGreaterThanOrEqual(1);
            expect(res.plans.every((p) => p.price <= 100)).toBe(true);

            expect(res.bestPlan).toBeDefined();
            expect(res.plans.map((p) => p.id)).toContain(res.bestPlan!.id);
            expect(res.bestPlan!.price).toBeLessThanOrEqual(100);
        });

        it("should change recommendation according to profile (Gamer vs Basico)", () => {
            const gamerCriteria: RecommendationCriteria = {
            city: "São Paulo",
            profile: "Gamer",
            };
            const basicoCriteria: RecommendationCriteria = {
            city: "São Paulo",
            profile: "Basico",
            };

            const gamerRes = recommendPlans(gamerCriteria);
            const basicoRes = recommendPlans(basicoCriteria);

            expect(gamerRes.plans.length).toBeGreaterThan(0);
            expect(basicoRes.plans.length).toBeGreaterThan(0);

            expect(gamerRes.bestPlan).toBeDefined();
            expect(basicoRes.bestPlan).toBeDefined();
            expect(gamerRes.bestPlan!.id).not.toBe(basicoRes.bestPlan!.id);
        });

        it("should ensure returned plans are ordered so that first is the bestPlan", () => {
            const criteria: RecommendationCriteria = {
            city: "São Paulo",
            profile: "Gamer",
            };

            const res = recommendPlans(criteria);
            expect(res.plans.length).toBeGreaterThanOrEqual(1);
            expect(res.bestPlan).toBeDefined();
            expect(res.plans[0].id).toBe(res.bestPlan!.id);
        });
    });

    describe("testing applyPlanFilters and helpers", () => {
        it("filterMinSpeed should keep only plans with speed >= minSpeed (Mbps)", () => {
            const result = filterMinSpeed(samplePlans, 100);
            
            expect(result.map((p) => p.id)).toEqual([2, 3]);
        });

        it("filterMaxPrice should keep only plans with price <= maxPrice", () => {
            const result = filterMaxPrice(samplePlans, 100);

            expect(result.map((p) => p.id)).toEqual([1, 2]);
        });

        it("applyPlanFilters with no filters returns all plans (preserve content)", () => {
            const original = [...samplePlans];
            const result = applyPlanFilters(samplePlans);

            expect(result).toEqual(original);
            expect(samplePlans).toEqual(original);
        });

        it("applyPlanFilters with both minSpeed and maxPrice applies both filters (intersection)", () => {
            const result = applyPlanFilters(samplePlans, 100, 150);
            expect(result.map((p) => p.id)).toEqual([2]);
        });

        it("applyPlanFilters should not mutate the input array (returns new array or filtered view)", () => {
            const copyBefore = JSON.stringify(samplePlans);
            const _ = applyPlanFilters(samplePlans, 100, 150);
            const copyAfter = JSON.stringify(samplePlans);
            
            expect(copyAfter).toBe(copyBefore);
        });
    });
});