// These datasets are written by the prebuild script and are absent from clean checkouts.
declare module '@/data/dinosaurs.json' {
  const dinosaurs: import('@/types/Dinosaur').Dinosaur[];
  export default dinosaurs;
}

declare module '@/data/dinoMetadata.json' {
  const metadata: import('@/types/DinosaurMetadata').DinosaurMetadata[];
  export default metadata;
}

declare module '@/data/searchIndex.json' {
  const searchIndex: import('@/types/SearchIndex').SearchIndex[];
  export default searchIndex;
}

declare module '*.css' {}
