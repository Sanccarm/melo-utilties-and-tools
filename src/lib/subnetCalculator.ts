export interface SubnetInput {
  ip: string;
  cidr: number;
}

export interface SubnetOutput {
  networkAddress: string;
  broadcastAddress: string;
  firstUsable: string | null;
  lastUsable: string | null;
  subnetMask: string;
  totalHosts: number;
  usableHosts: number;
  wildcardMask: string;
}

function ipToInt(ip: string): number {
  return ip.split('.').reduce((acc, octet) => (acc << 8) + parseInt(octet, 10), 0) >>> 0;
}

function intToIp(int: number): string {
  return [
    (int >>> 24) & 255,
    (int >>> 16) & 255,
    (int >>> 8) & 255,
    int & 255,
  ].join('.');
}

export function calculateSubnet({ ip, cidr }: SubnetInput): SubnetOutput {
  const ipInt = ipToInt(ip);
  const mask = cidr === 0 ? 0 : 0xffffffff << (32 - cidr);
  const network = ipInt & mask;
  const broadcast = network | (~mask >>> 0);

  const totalHosts = cidr === 32 ? 1 : 2 ** (32 - cidr);
  const usableHosts = cidr >= 31 ? 0 : totalHosts - 2;

  const firstUsable = cidr >= 31 ? null : intToIp(network + 1);
  const lastUsable = cidr >= 31 ? null : intToIp(broadcast - 1);

  const subnetMask = intToIp(mask);
  const wildcardMask = intToIp(~mask >>> 0);

  return {
    networkAddress: intToIp(network),
    broadcastAddress: intToIp(broadcast),
    firstUsable,
    lastUsable,
    subnetMask,
    totalHosts,
    usableHosts,
    wildcardMask,
  };
}
