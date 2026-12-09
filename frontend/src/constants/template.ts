// Starter project for a submission: a Python entry point, an identity model and a Dockerfile.
export const TEMPLATE_REPO_URL =
    'https://github.com/vita-epfl/OpenRestor-audio-restoration-template';

// HEAD is the default branch of the repository, so the link stays valid if the branch changes
export const TEMPLATE_ZIP_URL = `${TEMPLATE_REPO_URL}/archive/HEAD.zip`;

// Owner and name of the repository, as GitHub shows them above its files
export const TEMPLATE_REPO_NAME = 'vita-epfl / OpenRestor-audio-restoration-template';

// Page of one file of the template on GitHub, on the default branch
export function templateFileUrl(name: string): string {
    return `${TEMPLATE_REPO_URL}/blob/HEAD/${name}`;
}

// Builds the image and runs it on a folder of degraded audio, as the scoring does:
// no network, the input read-only. From the README of the template.
export const TEMPLATE_TEST_COMMAND = [
    'docker build -t openrestor-template:local .',
    'mkdir -p outputs',
    'docker run --rm --network none \\',
    '  -v /path/to/degraded:/input/degraded:ro \\',
    '  -v "$PWD/outputs:/output" \\',
    '  openrestor-template:local',
].join('\n');

// The files of the template, in the order the dialog explains them.
// key: the text in submission.template.files.<key>
export const TEMPLATE_FILES = [
    { key: 'model', name: 'model.py' },
    { key: 'runInference', name: 'run_inference.py' },
    { key: 'requirements', name: 'requirements.txt' },
    { key: 'dockerfile', name: 'Dockerfile' },
] as const;
