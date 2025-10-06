// Time input type
interface TimeInput {
  hours: number;
  minutes: number;
  seconds: number;
}

// File size with unit
interface FileSize {
  value: number;
  unit: 'B' | 'KB' | 'MB' | 'GB' | 'TB';
}

// Download speed with unit
interface DownloadSpeed {
  value: number;
  unit: 'bps' | 'Kbps' | 'Mbps' | 'Gbps' | 'Bps' | 'KBps' | 'MBps' | 'GBps';
}

// Calculator output types
export interface CalculateTimeOutput {
  timeInSeconds: number;
  formattedTime: TimeInput;
  humanReadable: string;
}

export interface CalculateFileSizeOutput {
  sizeInBytes: number;
  formattedSize: FileSize;
  humanReadable: string;
}

export interface CalculateDownloadSpeedOutput {
  speedInBytesPerSecond: number;
  formattedSpeed: DownloadSpeed;
  humanReadable: string;
}

export class DownloadCalculator {
  // Convert time to total seconds
  private static timeToSeconds(time: TimeInput): number {
    return time.hours * 3600 + time.minutes * 60 + time.seconds;
  }

  // Convert seconds to time object
  private static secondsToTime(totalSeconds: number): TimeInput {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = Math.floor(totalSeconds % 60);
    return { hours, minutes, seconds };
  }

  // Convert file size to bytes (decimal base)
  private static fileSizeToBytes(size: FileSize): number {
    const multipliers = {
      B: 1,
      KB: 1_000,
      MB: 1_000 ** 2,
      GB: 1_000 ** 3,
      TB: 1_000 ** 4,
    };
    return size.value * multipliers[size.unit];
  }

  // Convert bytes to human-readable file size (decimal base)
  private static bytesToFileSize(bytes: number): FileSize {
    const units: Array<'B' | 'KB' | 'MB' | 'GB' | 'TB'> = ['B', 'KB', 'MB', 'GB', 'TB'];
    let value = bytes;
    let unitIndex = 0;

    while (value >= 1000 && unitIndex < units.length - 1) {
      value /= 1000;
      unitIndex++;
    }

    return {
      value: Math.round(value * 100) / 100,
      unit: units[unitIndex],
    };
  }

  // Convert download speed to bytes per second (decimal base)
  private static speedToBytesPerSecond(speed: DownloadSpeed): number {
    const multipliers = {
      bps: 1 / 8,
      Kbps: 1_000 / 8,
      Mbps: (1_000 ** 2) / 8,
      Gbps: (1_000 ** 3) / 8,
      Bps: 1,
      KBps: 1_000,
      MBps: 1_000 ** 2,
      GBps: 1_000 ** 3,
    };
    return speed.value * multipliers[speed.unit];
  }

  // Convert bytes per second to human-readable speed (decimal base)
  private static bytesPerSecondToSpeed(bytesPerSecond: number): DownloadSpeed {
    const units: Array<'Bps' | 'KBps' | 'MBps' | 'GBps'> = ['Bps', 'KBps', 'MBps', 'GBps'];
    let value = bytesPerSecond;
    let unitIndex = 0;

    while (value >= 1000 && unitIndex < units.length - 1) {
      value /= 1000;
      unitIndex++;
    }

    return {
      value: Math.round(value * 100) / 100,
      unit: units[unitIndex],
    };
  }

  // Calculate download time given file size and speed
  static calculateTime(fileSize: FileSize, downloadSpeed: DownloadSpeed): CalculateTimeOutput {
    const sizeInBytes = this.fileSizeToBytes(fileSize);
    const speedInBytesPerSecond = this.speedToBytesPerSecond(downloadSpeed);
    const timeInSeconds = sizeInBytes / speedInBytesPerSecond;
    const formattedTime = this.secondsToTime(timeInSeconds);

    return {
      timeInSeconds,
      formattedTime,
      humanReadable: `${formattedTime.hours}h ${formattedTime.minutes}m ${formattedTime.seconds}s`,
    };
  }

  // Calculate file size given time and speed
  static calculateFileSize(time: TimeInput, downloadSpeed: DownloadSpeed): CalculateFileSizeOutput {
    const timeInSeconds = this.timeToSeconds(time);
    const speedInBytesPerSecond = this.speedToBytesPerSecond(downloadSpeed);
    const sizeInBytes = timeInSeconds * speedInBytesPerSecond;
    const formattedSize = this.bytesToFileSize(sizeInBytes);

    return {
      sizeInBytes,
      formattedSize,
      humanReadable: `${formattedSize.value} ${formattedSize.unit}`,
    };
  }

  // Calculate download speed given time and file size
  static calculateDownloadSpeed(time: TimeInput, fileSize: FileSize): CalculateDownloadSpeedOutput {
    const timeInSeconds = this.timeToSeconds(time);
    const sizeInBytes = this.fileSizeToBytes(fileSize);
    const speedInBytesPerSecond = sizeInBytes / timeInSeconds;
    const formattedSpeed = this.bytesPerSecondToSpeed(speedInBytesPerSecond);

    return {
      speedInBytesPerSecond,
      formattedSpeed,
      humanReadable: `${formattedSpeed.value} ${formattedSpeed.unit}`,
    };
  }
}
