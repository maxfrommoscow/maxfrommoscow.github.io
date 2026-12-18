window.StudioConfig={
  publicBase:'https://www.rushil.eu/tools/studio/',
  // Rushil.eu: GitHub Pages has no /api/. Empty = honest practice mode until the
  // Cloudflare Worker (services/studio-api) is live; then its https URL ending in /api/studio/.
  apiBase:'',
  // Only release files under a licence approved by the owner.
  textures:{codes:[],licenseUrl:'',largeDir:'/decors/large/'},
  labClips:{} // e.g. scratch:{src:'assets/scratch.mp4',description:'...',source:'https://...'}
};
