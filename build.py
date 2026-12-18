import os, re, json, glob, sys
P = sys.argv[1]; OUT = sys.argv[2]
C = "home search settings user heart star bell mail calendar camera trash edit download upload lock cloud chat folder file image music play pin phone cart bookmark share plus check close arrow sun moon globe link bolt".split()
N = {
 'lucide': "house search settings user heart star bell mail calendar camera trash-2 pencil download upload lock cloud message-circle folder file image music play map-pin phone shopping-cart bookmark share-2 plus check x arrow-right sun moon globe link zap",
 'feather': "home search settings user heart star bell mail calendar camera trash-2 edit-2 download upload lock cloud message-circle folder file image music play map-pin phone shopping-cart bookmark share-2 plus check x arrow-right sun moon globe link zap",
 'tabler': "home search settings user heart star bell mail calendar camera trash pencil download upload lock cloud message-circle folder file photo music player-play map-pin phone shopping-cart bookmark share plus check x arrow-right sun moon world link bolt",
 'heroicons': "home magnifying-glass cog-6-tooth user heart star bell envelope calendar camera trash pencil arrow-down-tray arrow-up-tray lock-closed cloud chat-bubble-oval-left folder document photo musical-note play map-pin phone shopping-cart bookmark share plus check x-mark arrow-right sun moon globe-alt link bolt",
 'iconoir': "home search settings user heart star bell mail calendar camera trash edit-pencil download upload lock cloud chat-bubble folder page media-image music-double-note play map-pin phone cart bookmark share-android plus check xmark arrow-right sun-light half-moon globe link flash",
 'phosphor': "house magnifying-glass gear user heart star bell envelope calendar camera trash pencil-simple download-simple upload-simple lock cloud chat-circle folder file image music-note play map-pin phone shopping-cart bookmark-simple share-network plus check x arrow-right sun moon globe link lightning",
 'bootstrap': "house search gear person heart star bell envelope calendar camera trash pencil download upload lock cloud chat folder file-earmark image music-note play geo-alt telephone cart bookmark share plus-lg check-lg x-lg arrow-right sun moon globe link-45deg lightning",
 'remix': "home search settings-3 user heart star notification-3 mail calendar camera delete-bin pencil download upload lock cloud chat-3 folder file image music play map-pin phone shopping-cart bookmark share add check close arrow-right sun moon global link flashlight",
 'material': "home search settings person favorite star notifications mail calendar_month photo_camera delete edit download upload lock cloud chat_bubble folder draft image music_note play_arrow location_on call shopping_cart bookmark share add check close arrow_forward light_mode dark_mode public link bolt",
}
rx = {}
for f in glob.glob(P+'/remixicon/package/icons/*/*.svg'): rx[os.path.basename(f)] = f
def rd(p):
  if not p or not os.path.exists(p): return None
  s = open(p).read()
  s = re.sub(r'<!--.*?-->','',s,flags=re.S)
  s = re.sub(r'\s+',' ',s).strip()
  s = re.sub(r'^<svg[^>]*>', lambda m: re.sub(r'\s(width|height|class|aria-hidden|data-slot)="[^"]*"','',m.group(0)), s)
  s = s.replace('> <','><')
  return s
def paths(lib, n):
  L = P
  if lib=='lucide': return {'outline': L+f'/lucide-static/package/icons/{n}.svg'}
  if lib=='feather': return {'outline': L+f'/feather-icons/package/dist/icons/{n}.svg'}
  if lib=='tabler': return {'outline': L+f'/_tabler_icons/package/icons/outline/{n}.svg','fill': L+f'/_tabler_icons/package/icons/filled/{n}.svg'}
  if lib=='heroicons': return {'outline': L+f'/heroicons/package/24/outline/{n}.svg','fill': L+f'/heroicons/package/24/solid/{n}.svg'}
  if lib=='iconoir': return {'outline': L+f'/iconoir/package/icons/regular/{n}.svg','fill': L+f'/iconoir/package/icons/solid/{n}.svg'}
  if lib=='phosphor':
    b = L+'/_phosphor-icons_core/package/assets/'
    d = {'outline': b+f'regular/{n}.svg'}
    for w in ['thin','light','bold','fill','duotone']: d[w] = b+f'{w}/{n}-{w}.svg'
    return d
  if lib=='bootstrap': return {'outline': L+f'/bootstrap-icons/package/icons/{n}.svg','fill': L+f'/bootstrap-icons/package/icons/{n}-fill.svg'}
  if lib=='remix': return {'outline': rx.get(n+'-line.svg') or rx.get(n+'.svg'), 'fill': rx.get(n+'-fill.svg')}
  if lib=='material':
    b = L+'/ms/package/'
    return {'outline': b+f'outlined/{n}.svg','fill': b+f'outlined/{n}-fill.svg','rounded': b+f'rounded/{n}.svg','rounded-fill': b+f'rounded/{n}-fill.svg','sharp': b+f'sharp/{n}.svg','sharp-fill': b+f'sharp/{n}-fill.svg'}
SK = {'lucide','feather','tabler','heroicons','iconoir'}
def norm(lib, style, s):
  vb = re.search(r'viewBox="([^"]+)"', s).group(1)
  body = re.sub(r'^<svg[^>]*>','',s); body = re.sub(r'</svg>$','',body).strip()
  body = re.sub(r'\s*/>','/>',body); body = body.replace('<path stroke="none" d="M0 0h24v24H0z" fill="none"/>','')
  body = re.sub(r'></(path|circle|line|polyline|polygon|rect|ellipse)>','/>',body)
  if lib in SK and style=='outline':
    body = re.sub(r'\s(stroke-width|stroke-linecap|stroke-linejoin)="[^"]*"','',body)
  body = body.replace('="currentColor"','="CC"').replace(' opacity="0.2"',' data-t="1"')
  return [vb, body]
out = {}
for lib, names in N.items():
  names = names.split(); assert len(names)==len(C), (lib, len(names))
  out[lib] = {}
  for c, n in zip(C, names):
    d = {k: rd(v) for k, v in paths(lib, n).items()}
    d = {k: v for k, v in d.items() if v}
    if 'outline' not in d: print('MISSING', lib, c, n); continue
    if lib=='bootstrap' and c in ('trash',) and os.path.exists(P+'/bootstrap-icons/package/icons/trash3.svg'):
      pass
    out[lib][c] = {k: norm(lib,k,v) for k,v in d.items()}
json.dump(out, open(OUT,'w'), separators=(',',':'))
print(os.path.getsize(OUT))
for lib in out: print(lib, len(out[lib]), sum('fill' in v for v in out[lib].values()))
