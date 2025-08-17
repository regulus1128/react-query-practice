import React, { createContext } from 'react'

export const BioContext = createContext();

export const BioProvider = ({ children }) => { // provider is like a warehouse

        const myName = 'Messi'
        return <BioContext.Provider value={myName}>
            {children}
        </BioContext.Provider>
}
