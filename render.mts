/*
import { getFunctions, getCompositionsOnLambda, renderMediaOnLambda, getRenderProgress } from '@remotion/lambda/client'
import dotenv from 'dotenv'

dotenv.config()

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
