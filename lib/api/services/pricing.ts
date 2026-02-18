import { get, post, put, del } from '../client';
import {
  RatePlan,
  CreateRatePlanRequest,
  RateRule,
  CreateRateRuleRequest,
  PricingConfig,
  UpdatePricingConfigRequest,
} from '../types';

export const pricingService = {
  // Rate Plans
  async getRatePlans(propertyId: string) {
    return get<RatePlan[]>(`/properties/${propertyId}/rate-plans`);
  },

  async getRatePlan(propertyId: string, id: string) {
    return get<RatePlan>(`/properties/${propertyId}/rate-plans/${id}`);
  },

  async createRatePlan(propertyId: string, data: CreateRatePlanRequest) {
    return post<RatePlan>(`/properties/${propertyId}/rate-plans`, data);
  },

  async updateRatePlan(
    propertyId: string,
    id: string,
    data: Partial<CreateRatePlanRequest>
  ) {
    return put<RatePlan>(`/properties/${propertyId}/rate-plans/${id}`, data);
  },

  async deleteRatePlan(propertyId: string, id: string) {
    return del<void>(`/properties/${propertyId}/rate-plans/${id}`);
  },

  // Rate Rules
  async getRateRules(propertyId: string, ratePlanId: string) {
    return get<RateRule[]>(
      `/properties/${propertyId}/rate-plans/${ratePlanId}/rate-rules`
    );
  },

  async createRateRule(propertyId: string, ratePlanId: string, data: CreateRateRuleRequest) {
    return post<RateRule>(
      `/properties/${propertyId}/rate-plans/${ratePlanId}/rate-rules`,
      data
    );
  },

  async updateRateRule(
    propertyId: string,
    ratePlanId: string,
    ruleId: string,
    data: Partial<CreateRateRuleRequest>
  ) {
    return put<RateRule>(
      `/properties/${propertyId}/rate-plans/${ratePlanId}/rate-rules/${ruleId}`,
      data
    );
  },

  async deleteRateRule(propertyId: string, ratePlanId: string, ruleId: string) {
    return del<void>(
      `/properties/${propertyId}/rate-plans/${ratePlanId}/rate-rules/${ruleId}`
    );
  },

  // Pricing Config
  async getPricingConfig(propertyId: string) {
    return get<PricingConfig>(`/properties/${propertyId}/pricing-config`);
  },

  async updatePricingConfig(
    propertyId: string,
    data: UpdatePricingConfigRequest
  ) {
    return put<PricingConfig>(`/properties/${propertyId}/pricing-config`, data);
  },
};
