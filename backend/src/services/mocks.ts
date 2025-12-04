import { Plan } from "../models/plan";
import { allPlansMock } from "./planService";


// estou usando esses mocks fixos afim de facilitar a demonstração de testes, em um cenário real eu utilizaria um spy para simular a resposta do repository e deixaria o teste independente da fonte de dados.

export const expectedNoFiltersFirstPage = [...allPlansMock].sort((a, b) => a.price - b.price).slice(0, 5);
export const expectedNoFiltersSecondPage = [...allPlansMock].sort((a, b) => a.price - b.price).slice(5, 10);
export const expectedNoFiltersThirdPage = [...allPlansMock].sort((a, b) => a.price - b.price).slice(10, 15);

export const expectedWithFiltersFirstPage = allPlansMock.filter((plan) => plan.city === "São Paulo" && plan.operator === "Vivo").sort((a, b) => a.price - b.price).slice(0, 5);
export const expectedWithFiltersSecondPage = allPlansMock.filter((plan) => plan.city === "São Paulo" && plan.operator === "Vivo").sort((a, b) => a.price - b.price).slice(5, 8);


export const samplePlans: Plan[] = [
  { id: 1, name: "A", speed: "50Mbps",  price: 50,  operator: "X", city: "C1", dataCap: 100 },
  { id: 2, name: "B", speed: "100Mbps", price: 100, operator: "X", city: "C1", dataCap: 200 },
  { id: 3, name: "C", speed: "1Gbps",   price: 200, operator: "Y", city: "C2", dataCap: 1000 },
];