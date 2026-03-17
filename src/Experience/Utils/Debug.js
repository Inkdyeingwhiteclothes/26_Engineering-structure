import GUI from 'lil-gui'

export default class Debug {
    constructor() {
        this.active = window.location.hash === '#debug'

        

        if (this.active) {
            console.log('Debug mode enabled')
            this.ui = new GUI()
        }
    }
}