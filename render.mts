import path from "path"
import dotenv from "dotenv"
import { enableTailwind } from "@remotion/tailwind-v4"
import { getFunctions, getCompositionsOnLambda, deploySite } from '@remotion/lambda'
import { renderMediaOnLambda, getRenderProgress } from '@remotion/lambda/client'

dotenv.config()

const deploy = async () => {
  const { serveUrl, siteName, stats } = await deploySite({
    entryPoint: path.resolve(process.cwd(), "src/remotion/index.ts"),
    bucketName: "remotionlambda-useast1-gzencowxto",
    siteName: "fake-text-video",
    region: "us-east-1",
    logLevel: 'verbose',
    options: {
      publicDir: path.resolve(process.cwd(), 'public'),
      onBundleProgress: (progress) => {
        console.log(`Bundle progress: ${progress}%`)
      },
      onUploadProgress: ({totalFiles, filesUploaded, totalSize, sizeUploaded}) => {
        console.log(`Upload progress: Total files ${totalFiles}, Files uploaded ${filesUploaded}, Total size ${totalSize}, Size uploaded ${sizeUploaded}`)
      },
      webpackOverride: (config) => {
        const base = enableTailwind(config)
      
        return {
          ...base,
          resolve: {
            ...(base.resolve ?? {}),
            alias: {
              ...(base.resolve?.alias ?? {}),
              "@": path.resolve(process.cwd(), "."),
            },
            extensions: Array.from(
              new Set([".ts", ".tsx", ".js", ".jsx", ".json", ...(base.resolve?.extensions ?? [])])
            )
          }
        }
      }    
    }
  })

  console.log(serveUrl, siteName, stats)
}

deploy()

/*
const functions = await getFunctions({
    region: 'us-east-1',
    compatibleOnly: true
})

const compositions = await getCompositionsOnLambda({
    functionName: "remotion-render-4-0-332-mem2048mb-disk2048mb-120sec", // from functions
    inputProps: {},
    region: 'us-east-1',
    serveUrl: 'fake-text-video', // site name assigned when deploying site
    envVariables: {}
})

const render = await renderMediaOnLambda({
    functionName: "remotion-render-4-0-332-mem2048mb-disk2048mb-120sec",  // from functions
    inputProps: {},
    region: 'us-east-1',
    serveUrl: 'fake-text-video',
    codec: 'h264',
    composition: 'Main',
})

while (true) {
    const data = render

    const progress = await getRenderProgress({
        renderId: data.renderId,
        bucketName: data.bucketName,
        functionName: 'remotion-render-4-0-332-mem2048mb-disk2048mb-120sec',
        region: 'us-east-1',
    })

    if (progress.done) {
        console.log(progress.outputFile)
        break
    }

    if (progress.fatalErrorEncountered) {
        console.log(progress.errors.filter((e) => e.isFatal))
        break
    }

    console.log(progress.overallProgress)
}
*/
