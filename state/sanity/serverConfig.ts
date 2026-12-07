import {createClient} from 'next-sanity'

const key = process.env.SANITY_SERVER_ID || ''
export default createClient({
    dataset: 'production', 
    projectId: key,
    apiVersion: '2026-06-11', 
    useCdn: true
})