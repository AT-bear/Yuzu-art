import { Timestamp } from '../protos/google/protobuf/timestamp';

export class TimeUtils {
  /**
   * 将 Date 转换为 Timestamp
   */
  static toTimestamp(date: Date): Timestamp {
    const seconds = Math.floor(date.getTime() / 1000);
    const nanos = (date.getTime() % 1000) * 1000000;
    return { seconds, nanos };
  }

  /**
   * 将 Timestamp 转换为 Date
   */
  static fromTimestamp(timestamp: Timestamp | undefined): Date | undefined {
    if (!timestamp) return undefined;
    return new Date(timestamp.seconds * 1000 + timestamp.nanos / 1000000);
  }

  /**
   * 获取当前时间的 Timestamp
   */
  static now(): Timestamp {
    return this.toTimestamp(new Date());
  }

  /**
   * 验证时间字符串格式
   */
  static isValidDateString(dateString: string): boolean {
    const date = new Date(dateString);
    return !isNaN(date.getTime());
  }

  /**
   * 标准化时间字符串（确保时区处理）
   */
  static normalizeDateString(dateString: string): string {
    return new Date(dateString).toISOString();
  }
}