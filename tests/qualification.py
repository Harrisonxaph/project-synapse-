from pathlib import Path
import shutil
from playwright.sync_api import sync_playwright, expect

with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=shutil.which('chromium'))
    page=browser.new_page(has_touch=True, reduced_motion='reduce')
    errors=[]
    requests=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.on('request',lambda r:requests.append(r.url))
    base='http://127.0.0.1:8050/'
    page.goto(base)
    expect(page.locator('#runtime')).to_contain_text('ready')
    page.wait_for_function('!!navigator.serviceWorker.controller')
    page.context.set_offline(True)
    for file in sorted(Path('.').glob('*.html')):
        page.goto(base+file.name)
        for w,h in [(375,812),(844,390),(1180,820)]:
            page.set_viewport_size(dict(width=w,height=h))
            assert page.evaluate('document.body.scrollWidth<=innerWidth'),file
            issues=page.evaluate("""() => [...document.querySelectorAll('input,select,textarea,button,summary,a')].filter(el=>{
                if(!el.getClientRects().length)return false
                const r=(el.type==='checkbox'?el.closest('label'):el).getBoundingClientRect()
                return r.height<43.9 || r.width<43.9 ||
                  !(el.labels?.length || el.getAttribute('aria-label') || el.textContent.trim())
            }).map(el=>el.outerHTML.slice(0,75))""")
            assert not issues,(file,w,issues)
        assert page.locator('h1').count()==1
        assert page.evaluate("new Set([...document.querySelectorAll('[id]')].map(el=>el.id)).size===document.querySelectorAll('[id]').length")
    page.goto(base)
    page.set_viewport_size(dict(width=375,height=812))
    page.locator('#run').tap()
    expect(page.locator('mark')).to_have_count(2)
    assert all(url.startswith(base) for url in requests),requests
    assert not errors,errors
    print('Checked',len(list(Path('.').glob('*.html'))),'pages. No off-origin page requests.')
    browser.close()
