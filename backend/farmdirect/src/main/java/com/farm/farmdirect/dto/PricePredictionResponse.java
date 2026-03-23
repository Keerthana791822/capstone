package com.farm.farmdirect.dto;

import lombok.*;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class PricePredictionResponse {
    private Double predictedPrice;
    private Double confidenceInterval;
}
