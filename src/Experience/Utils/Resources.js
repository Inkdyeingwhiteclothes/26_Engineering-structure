import EventEmitter from "./EventEmitter.js";
import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'


export default class Resources extends EventEmitter {
    constructor(sources) {
        super()

        // Options
        this.sources = sources

        // Setup
        this.items = {}
        this.toLoad = this.sources.length
        this.loaded = 0

        this.setLoaders()
        this.startLoading()
    }

    setLoaders()
    {
        this.loaders = {
            gltfLoader: new GLTFLoader(),
            textureLoader: new THREE.TextureLoader(),
            cubeTextureLoader: new THREE.CubeTextureLoader()
        }
    }

    startLoading()
    {
        console.log('starting to load')
        //Load each source
        for(const source of this.sources)
        {
            if(source.type === 'gltfModel')
            {
                this.loaders.gltfLoader.load(source.path, 
                    (file) => {
                    this.sourceLoaded(source, file)
                })
            }
            else if(source.type === 'texture')
            {
                this.loaders.textureLoader.load(source.path, 
                    (file) => {
                    this.sourceLoaded(source, file)
                })
            }
            else if(source.type === 'cubeTexture')
            {
                console.log('loading cube texture')
                this.loaders.cubeTextureLoader.load(source.path, 
                    (file) => {
                    this.sourceLoaded(source, file)
                    console.log('cube texture loaded')
                })
            }
        }
    }

    sourceLoaded(source, file)
    {
        this.items[source.name] = file
        this.loaded++
        console.log('loaded', this.loaded, this.toLoad)
        if(this.loaded === this.toLoad)
        {
            this.trigger('ready')
        }
    }
}
