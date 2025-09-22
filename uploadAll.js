import { NFTStorage, File } from 'nft.storage'
import fs from 'fs'
import path from 'path'
import dotenv from 'dotenv'

dotenv.config()

const client = new NFTStorage({ token: process.env.NFT_STORAGE_KEY })

async function uploadFile(filePath) {
    try {
        const data = fs.readFileSync(filePath)
        const fileName = path.basename(filePath)
        const nftFile = new File([data], fileName)
        const cid = await client.storeBlob(nftFile)
        console.log(`Uploaded ${fileName} → CID: ${cid}`)
        return cid
    } catch (err) {
        console.error(`Failed to upload ${filePath}:`, err.message)
    }
}

async function uploadFolder(folderPath) {
    const files = fs.readdirSync(folderPath)
    for (const file of files) {
        const fullPath = path.join(folderPath, file)
        if (fs.statSync(fullPath).isFile()) {
            await uploadFile(fullPath)
        }
    }
}

// Upload all files in the 'documents' folder
uploadFolder('./documents')
