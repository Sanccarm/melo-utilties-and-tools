import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { createFileRoute } from '@tanstack/react-router'
import { useBandwidthCalculator } from '@/hooks/useBandwidthCalculator'
import { useEffect, useState } from 'react'
import { DownloadCalculator } from "@/lib/bandwidthCalculator"
import type { CalculateTimeOutput, CalculateFileSizeOutput, CalculateDownloadSpeedOutput } from "@/lib/bandwidthCalculator"

export const Route = createFileRoute('/bandwidth-calculator/')({
    component: RouteComponent,
})

function RouteComponent() {
    const {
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
    } = useBandwidthCalculator()

    const [validationError, setValidationError] = useState<string>("")
    const [calculationResult, setCalculationResult] = useState<{
        type: 'time' | 'fileSize' | 'downloadSpeed',
        data: CalculateTimeOutput | CalculateFileSizeOutput | CalculateDownloadSpeedOutput
    } | null>(null)

    // Check if time is filled (any of hours, minutes, or seconds)
    const isTimeFilled = hourInput !== null || minuteInput !== null || secondInput !== null
    const isFileSizeFilled = fileSizeInput !== null
    const isDownloadSpeedFilled = downloadSpeedInput !== null

    useEffect(() => {
        // Count how many of the three categories are filled
        const filledCount = [isTimeFilled, isFileSizeFilled, isDownloadSpeedFilled].filter(Boolean).length

        if (filledCount === 0) {
            setValidationError("")
            setCalculationResult(null)
        } else if (filledCount === 1) {
            setValidationError("Please fill out at least 2 of the 3 fields (Time, File Size, Download Speed)")
            setCalculationResult(null)
        } else if (filledCount === 2) {
            setValidationError("")
            
            // Calculate download speed if time and file size are filled
            if (isTimeFilled && isFileSizeFilled && !isDownloadSpeedFilled) {
                const result = DownloadCalculator.calculateDownloadSpeed(
                    {
                        hours: hourInput ?? 0,
                        minutes: minuteInput ?? 0,
                        seconds: secondInput ?? 0
                    },
                    {
                        value: fileSizeInput ?? 0,
                        unit: fileSizeUnitInput as 'B' | 'KB' | 'MB' | 'GB' | 'TB'
                    }
                );
                setCalculationResult({ type: 'downloadSpeed', data: result })
            }
            
            // Calculate file size if time and download speed are filled
            if (isTimeFilled && !isFileSizeFilled && isDownloadSpeedFilled) {
                const result = DownloadCalculator.calculateFileSize(
                    {
                        hours: hourInput ?? 0,
                        minutes: minuteInput ?? 0,
                        seconds: secondInput ?? 0
                    },
                    {
                        value: downloadSpeedInput ?? 0,
                        unit: downloadSpeedUnitInput as 'bps' | 'Kbps' | 'Mbps' | 'Gbps' | 'Bps' | 'KBps' | 'MBps' | 'GBps'
                    }
                );
                setCalculationResult({ type: 'fileSize', data: result })
            }
            
            // Calculate time if file size and download speed are filled
            if (!isTimeFilled && isFileSizeFilled && isDownloadSpeedFilled) {
                const result = DownloadCalculator.calculateTime(
                    {
                        value: fileSizeInput ?? 0,
                        unit: fileSizeUnitInput as 'B' | 'KB' | 'MB' | 'GB' | 'TB'
                    },
                    {
                        value: downloadSpeedInput ?? 0,
                        unit: downloadSpeedUnitInput as 'bps' | 'Kbps' | 'Mbps' | 'Gbps' | 'Bps' | 'KBps' | 'MBps' | 'GBps'
                    }
                );
                setCalculationResult({ type: 'time', data: result })
            }
        } else if (filledCount === 3) {
            setValidationError("Please leave one field empty to calculate")
            setCalculationResult(null)
        }
    }, [isTimeFilled, isFileSizeFilled, isDownloadSpeedFilled, hourInput, minuteInput, secondInput, fileSizeInput, downloadSpeedInput, fileSizeUnitInput, downloadSpeedUnitInput])

    function onChangeHours(e: React.ChangeEvent<HTMLInputElement>) {
        const value = e.target.value.replace(/\D/g, "");
        if (value === "") {
            setHourInput(null);
            return;
        }

        const num = Number(value)
        setHourInput(num)
    }

    function onChangeMinutes(e: React.ChangeEvent<HTMLInputElement>) {
        const value = e.target.value.replace(/\D/g, "");
        if (value === "") {
            setMinuteInput(null);
            return;
        }

        const num = Number(value)
        setMinuteInput(num)
    }

    function onChangeSeconds(e: React.ChangeEvent<HTMLInputElement>) {
        const value = e.target.value.replace(/\D/g, "");
        if (value === "") {
            setSecondInput(null);
            return;
        }

        const num = Number(value)
        setSecondInput(num)
    }

    function onChangeFileSize(e: React.ChangeEvent<HTMLInputElement>) {
        const value = e.target.value.replace(/\D/g, "");
        if (value === "") {
            setFileSizeInput(null);
            return;
        }

        const num = Number(value)
        setFileSizeInput(num)
    }

    function onChangeFileSizeUnit(value: string) {
        setFileSizeUnitInput(value)
    }

    function onChangeDownloadSpeedUnit(value: string) {
        setDownloadSpeedUnitInput(value)
    }

    function onChangeDownloadSpeed(e: React.ChangeEvent<HTMLInputElement>) {
        const value = e.target.value.replace(/\D/g, "");
        if (value === "") {
            setDownloadSpeedInput(null);
            return;
        }

        const num = Number(value)
        setDownloadSpeedInput(num)
    }

    return (
        <div className="py-6 space-y-6">
            <Card className="shadow-lg border border-border/40">
                <CardHeader>
                    <CardTitle className="text-xl font-semibold">Bandwidth Calculator</CardTitle>
                    <CardDescription>Enter two of the three to calculate the missing input.</CardDescription>
                </CardHeader>
                <CardContent className="grid gap-2">
                    {validationError && (
                        <div className="text-sm text-red-500 font-medium p-2 rounded">
                            {validationError}
                        </div>
                    )}
                    <div className="flex flex-col space-y-2">
                        <Label>Time</Label>
                        <div className='flex space-x-4'>
                            <Input type="text" inputMode="numeric" className='w-24' placeholder='Hours' onChange={onChangeHours} value={hourInput ?? ""}></Input>
                            <Input type="text" inputMode="numeric" className='w-24' placeholder='Minutes' onChange={onChangeMinutes} value={minuteInput ?? ""}></Input>
                            <Input type="text" inputMode="numeric" className='w-24' placeholder='Seconds' onChange={onChangeSeconds} value={secondInput ?? ""}></Input>
                        </div>
                    </div>
                    <div className="flex-col space-y-2">
                        <Label>File Size</Label>
                    </div>
                    <div className="flex space-x-4">
                        <Input type="text" inputMode="numeric" className='w-24' placeholder='File Size' onChange={onChangeFileSize} value={fileSizeInput ?? ""}></Input>
                        <Select onValueChange={onChangeFileSizeUnit} value={fileSizeUnitInput}>
                            <SelectTrigger className="w-20">
                                <SelectValue placeholder="Unit" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="B">B</SelectItem>
                                <SelectItem value="KB">KB</SelectItem>
                                <SelectItem value="MB">MB</SelectItem>
                                <SelectItem value="GB">GB</SelectItem>
                                <SelectItem value="TB">TB</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                    <div>
                        <Label>Download Speed</Label>
                    </div>
                    <div className="flex space-x-4">
                        <Input type="text" inputMode="numeric" className='w-24' placeholder='Speed' onChange={onChangeDownloadSpeed} value={downloadSpeedInput ?? ""}></Input>
                        <Select onValueChange={onChangeDownloadSpeedUnit} value={downloadSpeedUnitInput}>
                            <SelectTrigger className="w-20">
                                <SelectValue placeholder="Unit" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="bps">bps</SelectItem>
                                <SelectItem value="Kbps">Kbps</SelectItem>
                                <SelectItem value="Mbps">Mbps</SelectItem>
                                <SelectItem value="Gbps">Gbps</SelectItem>
                                <SelectItem value="Bps">Bps</SelectItem>
                                <SelectItem value="KBps">KBps</SelectItem>
                                <SelectItem value="MBps">MBps</SelectItem>
                                <SelectItem value="GBps">GBps</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </CardContent>
            </Card>

            {calculationResult && (
                <Card className="shadow-lg border border-border/40">
                    <CardHeader>
                        <CardTitle className="text-xl font-semibold">Calculation Results</CardTitle>
                        <CardDescription>
                            {calculationResult.type === 'time' && 'Calculated download time'}
                            {calculationResult.type === 'fileSize' && 'Calculated file size'}
                            {calculationResult.type === 'downloadSpeed' && 'Calculated download speed'}
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="grid gap-4">
                            {calculationResult.type === 'time' && (
                                <>
                                    <div className="flex justify-between items-center p-3  rounded border">
                                        <span className="font-medium ">Time Required:</span>
                                        <span className="text-lg font-mono ">
                                            {(calculationResult.data as CalculateTimeOutput).humanReadable}
                                        </span>
                                    </div>
                                    <div className="flex justify-between items-center p-3  rounded border">
                                        <span className="font-medium ">Total Seconds:</span>
                                        <span className=" text-lg font-mono ">
                                            {(calculationResult.data as CalculateTimeOutput).timeInSeconds.toFixed(2)}s
                                        </span>
                                    </div>
                                </>
                            )}
                            
                            {calculationResult.type === 'fileSize' && (
                                <>
                                    <div className="flex justify-between items-center p-3 rounded border">
                                        <span className="font-medium">File Size:</span>
                                        <span className="text-lg font-mono">
                                            {(calculationResult.data as CalculateFileSizeOutput).humanReadable}
                                        </span>
                                    </div>
                                    <div className="flex justify-between items-center p-3 rounded border">
                                        <span className="font-medium ">Total Bytes:</span>
                                        <span className="text-lg font-mono ">
                                            {(calculationResult.data as CalculateFileSizeOutput).sizeInBytes.toLocaleString()} bytes
                                        </span>
                                    </div>
                                </>
                            )}
                            
                            {calculationResult.type === 'downloadSpeed' && (
                                <>
                                    <div className="flex justify-between items-center p-3 rounded border">
                                        <span className="font-medium ">Download Speed:</span>
                                        <span className="text-lg font-mono ">
                                            {(calculationResult.data as CalculateDownloadSpeedOutput).humanReadable}
                                        </span>
                                    </div>
                                    <div className="flex justify-between items-center p-3  rounded border">
                                        <span className="font-medium ">Bytes per Second:</span>
                                        <span className="text-lg font-mono ">
                                            {(calculationResult.data as CalculateDownloadSpeedOutput).speedInBytesPerSecond.toFixed(2)} Bps
                                        </span>
                                    </div>
                                </>
                            )}
                        </div>
                    </CardContent>
                </Card>
            )}
        </div>
    )
}