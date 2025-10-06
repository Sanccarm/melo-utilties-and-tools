import { useEffect, useState, type Dispatch } from "react";

interface UseBandwidthCalculatorOutput {
    hourInput: number | null
    minuteInput: number | null
    secondInput: number | null
    fileSizeInput: number | null
    downloadSpeedInput: number | null
    fileSizeUnitInput: string
    downloadSpeedUnitInput: string
    setHourInput: Dispatch<React.SetStateAction<number | null>>
    setMinuteInput: Dispatch<React.SetStateAction<number | null>>
    setSecondInput: Dispatch<React.SetStateAction<number | null>>
    setFileSizeInput: Dispatch<React.SetStateAction<number | null>>
    setDownloadSpeedInput: Dispatch<React.SetStateAction<number | null>>
    setFileSizeUnitInput: Dispatch<React.SetStateAction<string>>
    setDownloadSpeedUnitInput: Dispatch<React.SetStateAction<string>>
}

export function useBandwidthCalculator(): UseBandwidthCalculatorOutput {
    const [hourInput, setHourInput] = useState<number | null>(null)
    const [minuteInput, setMinuteInput] = useState<number | null>(null)
    const [secondInput, setSecondInput] = useState<number | null>(null)
    const [fileSizeInput, setFileSizeInput] = useState<number | null>(null)
    const [downloadSpeedInput, setDownloadSpeedInput] = useState<number | null>(null)
    const [fileSizeUnitInput, setFileSizeUnitInput] = useState<string>("")
    const [downloadSpeedUnitInput, setDownloadSpeedUnitInput] = useState<string>("")

    useEffect(() => {

    })


    return {
        setHourInput,
        setMinuteInput,
        setSecondInput,
        setFileSizeInput,
        setDownloadSpeedInput,
        setFileSizeUnitInput,
        setDownloadSpeedUnitInput,
        hourInput,
        minuteInput,
        secondInput,
        fileSizeInput,
        downloadSpeedInput,
        fileSizeUnitInput,
        downloadSpeedUnitInput
    }
}