import { calculateSubnet, type SubnetInput, type SubnetOutput } from "@/lib/subnetCalculator";

interface UseSubnetCalculatorProps {
    subnetCalulatorInput: SubnetInput
}

interface UseSubnetCalculatorOutput {
    subnetCalculatorOutput: SubnetOutput
}

export function useSubnetCalculator(
    { subnetCalulatorInput }: UseSubnetCalculatorProps
): UseSubnetCalculatorOutput {
    return {
        subnetCalculatorOutput: calculateSubnet(subnetCalulatorInput)
    }
}