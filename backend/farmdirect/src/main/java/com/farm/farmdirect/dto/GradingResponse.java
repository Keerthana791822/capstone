package com.farm.farmdirect.dto;

import lombok.*;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class GradingResponse {
    private String grade;
    private Double confidence;
    private Double defectPercentage;
}
