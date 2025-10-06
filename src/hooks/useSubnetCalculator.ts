import { isValidIPv4 } from "@/lib/ipaddress";
import { calculateSubnet, type SubnetOutput } from "@/lib/subnetCalculator";
import { useEffect, useState, type Dispatch } from "react";

interface UseSubnetCalculatorOutput {
    subnetCalculatorOutput: SubnetOutput | null
    isValidIpAddress: boolean
    setIpAddressInput: Dispatch<React.SetStateAction<string>>,
    setCidrInput: Dispatch<React.SetStateAction<number | null>>
    ipAddressInput: string,
    cidrInput: number | null
}

export function useSubnetCalculator(): UseSubnetCalculatorOutput {
    const [ipAddressInput, setIpAddressInput] = useState<string>("")
    const [cidrInput, setCidrInput] = useState<number | null>(null)
    const [subnetCalculatorOutput, setSubnetCalculatorOutput] = useState<SubnetOutput | null>(null)
    const [isValidIpAddress, setIsValidIpAddress] = useState<boolean>(false)

    useEffect(() => {
        if (cidrInput === null || !isValidIpAddress) {
            setSubnetCalculatorOutput(null)
            return
        }
        const subnetOutput = calculateSubnet({ ip: ipAddressInput, cidr: cidrInput })
        setSubnetCalculatorOutput(subnetOutput)
    }, [ipAddressInput, cidrInput, isValidIpAddress])

    useEffect(() => {
        setIsValidIpAddress(isValidIPv4(ipAddressInput))
    }, [ipAddressInput])

    return {
        subnetCalculatorOutput,
        isValidIpAddress,
        setIpAddressInput,
        setCidrInput,
        ipAddressInput,
        cidrInput
    }
}