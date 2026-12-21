// Stuurt bezoekers van molitademo2.pages.dev permanent (301) door naar valdonature.com.
// Het pad blijft behouden: molitademo2.pages.dev/x -> valdonature.com/x
export async function onRequest(context) {
  const url = new URL(context.request.url);
  if (url.hostname === 'molitademo2.pages.dev') {
    url.hostname = 'valdonature.com';
    url.protocol = 'https:';
    url.port = '';
    return Response.redirect(url.toString(), 301);
  }
  return context.next();
}
