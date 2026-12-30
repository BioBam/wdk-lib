import { cdk } from 'projen';
const project = new cdk.JsiiProject({
  author: 'Robert Nica',
  authorAddress: 'rnica@biobam.com',
  defaultReleaseBranch: 'main',
  jsiiVersion: '~5.8.9',
  name: 'wdk-lib',
  projenrcTs: true,
  repositoryUrl: 'https://github.com/biobam/wdk-lib.git',

  // publishToPypi: {
  //   distName: 'wdk-lib',
  //   module: 'wdk-lib',
  // },

  releaseToNpm: false,

  publishToMaven: {
    mavenGroupId: 'com.biobam',
    mavenArtifactId: 'wdk-lib',
    javaPackage: 'com.biobam.wdk.lib',
    mavenRepositoryUrl: 'https://maven.pkg.github.com/biobam/wdk-lib',
  },

  // elkjs is pinned: the diagrams call its layout worker directly (src/lib/viewer).
  deps: ['cwl-ts-auto', 'js-yaml', 'elkjs@0.12.2'], /* Runtime dependencies of this module. */
  // description: undefined,  /* The description is just a string that helps people understand the purpose of the package. */
  devDeps: ['@types/js-yaml'], /* Build dependencies for this module. */
  peerDeps: ['constructs'], /* Peer dependencies of this module. */
  bundledDeps: ['cwl-ts-auto', 'js-yaml', 'elkjs'], /* Dependencies to bundle with this module. */
  // packageName: undefined,  /* The "name" in package.json. */
});

// -- start generate java API documentation
// Add a task to generate API_JAVA.md from the .jsii manifest. Used code from https://github.com/projen/projen/blob/main/src/cdk/jsii-docgen.ts
const mdApiJava = 'API_JAVA.md';
const docgen = project.addTask('docgen-java', {
  description: `Generate ${mdApiJava} from .jsii manifest`,
  exec: `jsii-docgen -o ${mdApiJava} -l java`,
});
project.postCompileTask.spawn(docgen);
project.gitignore.include(`/${mdApiJava}`);
project.annotateGenerated(`/${mdApiJava}`);

// -- end generate java API documentation

project.gitignore.exclude('.DS_Store');
// Written by examples/render-diagrams.ts. It is mostly the layout engine, so it is not committed.
project.gitignore.exclude('/docs/diagrams/index.html');

project.synth();