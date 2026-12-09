import type { DatasetStorage } from 'src/types/datasets';

// Command that downloads every file under one bucket prefix into ./<bucket>/<prefix>.
// `aws s3 sync` copies in parallel and skips complete files, so running it again resumes
// a broken download. AWS_RESPONSE_CHECKSUM_VALIDATION=when_required stops the
// x-amz-checksum-mode header of recent AWS CLI versions: the proxy of datasets.epfl.ch
// answers 403 SignatureDoesNotMatch to it.
export function syncCommand(storage: DatasetStorage, prefix: string): string {
    return [
        'AWS_RESPONSE_CHECKSUM_VALIDATION=when_required aws s3 sync',
        `s3://${storage.bucket}/${prefix}`,
        `./${storage.bucket}/${prefix}`,
        '--no-sign-request',
        `--endpoint-url ${storage.endpoint}`,
    ].join(' ');
}

const MB = 1e6;
const GB = 1e9;
const TB = 1e12;

// Byte count for people: "2.2 TB", "274 GB", "15.9 MB"
export function formatSize(bytes: number, locale: string): string {
    const [value, unit] =
        bytes >= TB ? [bytes / TB, 'TB'] : bytes >= GB ? [bytes / GB, 'GB'] : [bytes / MB, 'MB'];
    const number = new Intl.NumberFormat(locale, { maximumFractionDigits: 1 }).format(value);
    return `${number} ${unit}`;
}
