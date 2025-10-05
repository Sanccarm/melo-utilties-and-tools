import { createFileRoute } from '@tanstack/react-router'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useEffect, useState } from 'react'
import { calculateSubnet, type SubnetOutput } from '@/lib/subnetCalculator'
import { isValidIPv4 } from '@/lib/ipaddress'

export const Route = createFileRoute('/')({
  component: App,
})

function App() {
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


  function onIpAddressInputChange(e: React.ChangeEvent<HTMLInputElement>) {
    const value = e.target.value

    setIpAddressInput(value)
  }

  function onCidrInputChange(e: React.ChangeEvent<HTMLInputElement>) {
    const raw = e.target.value.replace(/\D/g, ""); // only digits

    if (raw === "") {
      setCidrInput(null);
      return;
    }

    const num = Number(raw);
    const cidr = Math.min(32, Math.max(0, num));

    setCidrInput(cidr);
  }

  return (
    <>
      <div className="py-6 space-y-6">
        <Card className="shadow-lg border border-border/40">
          <CardHeader>
            <CardTitle className="text-xl font-semibold">Subnet Calculator</CardTitle>
            <CardDescription>Enter an IPv4 address and CIDR prefix to calculate network details.</CardDescription>
          </CardHeader>

          <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col space-y-2">
              <Label htmlFor="ip">IP Address</Label>
              <Input
                id="ip"
                placeholder="192.168.1.0"
                onChange={onIpAddressInputChange}
                value={ipAddressInput}
                className={isValidIpAddress || ipAddressInput === "" ? "text-foreground" : "border-destructive text-destructive"}
              />
              {!isValidIpAddress && ipAddressInput !== "" && (
                <span className="text-destructive text-sm">Invalid IPv4 address</span>
              )}
            </div>

            <div className="flex flex-col space-y-2">
              <Label htmlFor="cidr">CIDR</Label>
              <Input
                id="cidr"
                type="text"
                inputMode="numeric"
                placeholder="24"
                onChange={onCidrInputChange}
                value={cidrInput ?? ""}
              />
            </div>
          </CardContent>
        </Card>

        {subnetCalculatorOutput && (
          <Card className="shadow-lg border border-border/40">
            <CardHeader>
              <CardTitle className="text-lg font-medium">Subnet Details</CardTitle>
              <CardDescription>Calculated network information</CardDescription>
            </CardHeader>

            <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <Detail label="Network Address" value={subnetCalculatorOutput.networkAddress} />
              <Detail label="Broadcast Address" value={subnetCalculatorOutput.broadcastAddress} />
              <Detail label="First Usable" value={subnetCalculatorOutput.firstUsable ?? "—"} />
              <Detail label="Last Usable" value={subnetCalculatorOutput.lastUsable ?? "—"} />
              <Detail label="Subnet Mask" value={subnetCalculatorOutput.subnetMask} />
              <Detail label="Wildcard Mask" value={subnetCalculatorOutput.wildcardMask} />
              <Detail label="Total Hosts" value={subnetCalculatorOutput.totalHosts.toString()} />
              <Detail label="Usable Hosts" value={subnetCalculatorOutput.usableHosts.toString()} />
            </CardContent>
          </Card>
        )}
      </div>
    </>
  )
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between items-center bg-muted/40 rounded-lg p-3">
      <span className="font-medium text-muted-foreground">{label}</span>
      <span className="font-mono">{value}</span>
    </div>
  )
}