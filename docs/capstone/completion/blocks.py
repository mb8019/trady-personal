"""Helpers that turn report content into Build.java blocks (template paragraph indices are prototypes)."""
BODY_CS = 15      # 맑은 고딕 11pt
BODY_PS = 29      # box body paragraph

def h1(text, page_break=False):
    return {"t": "para", "proto": 71, "runs": [[text, 21]], "pageBreak": page_break}

def h2(text):
    return {"t": "para", "proto": 72, "runs": [["  ", 22], [text, 19]]}

def plain(text, proto=58, cs=19, ps=None):
    b = {"t": "para", "proto": proto, "runs": [[text, cs]] if text else []}
    if ps is not None: b["ps"] = ps
    return b

def blank():
    return {"t": "para", "proto": 58, "runs": []}

def box(paras, ps=BODY_PS, cs=BODY_CS):
    """paras: list of str or list of [text, cs] runs; '' = empty line"""
    cells = [{"r": 0, "c": 0, "from": [0, 0], "paras": paras, "csId": cs, "ps": ps}]
    return {"t": "table", "proto": 57, "cols": [45922], "rows": [1500], "cells": cells}

def refs_box(items):
    cells = [{"r": 0, "c": 0, "from": [0, 0], "paras": items}]
    return {"t": "table", "proto": 114, "cols": [45922], "rows": [1500], "cells": cells}

def fig(images, two_up=False):
    """images: [{id, width, caption}]"""
    return {"t": "fig", "proto": 92 if two_up else 94, "images": images, "ps": 26}

def team_table(header, rows):
    cols = [6290, 6290, 6290, 28126]
    cells = [{"r": 0, "c": i, "from": [0, i], "paras": [h]} for i, h in enumerate(header)]
    for r, row in enumerate(rows, start=1):
        for c, v in enumerate(row):
            cells.append({"r": r, "c": c, "from": [1, c], "paras": v if isinstance(v, list) else [v]})
    return {"t": "table", "proto": 66, "cols": cols, "rows": [1948] + [3000] * len(rows), "cells": cells}

def gantt(months, groups):
    """groups: [(category, [(content, [month indices]) ...]) ...]"""
    m = len(months)
    mw = 24337 // m
    cols = [6301, 17361] + [mw] * (m - 1) + [24337 - mw * (m - 1)]
    cells = [
        {"r": 0, "c": 0, "rs": 2, "from": [0, 0], "paras": ["구분"]},
        {"r": 0, "c": 1, "rs": 2, "from": [0, 1], "paras": ["추진내용"]},
        {"r": 0, "c": 2, "cs": m, "from": [0, 2], "paras": ["프로젝트 기간"]},
    ]
    for i, name in enumerate(months):
        cells.append({"r": 1, "c": 2 + i, "from": [1, 2], "paras": [name]})
    r = 2
    for cat, items in groups:
        cells.append({"r": r, "c": 0, "rs": len(items), "from": [2, 0], "paras": [cat]})
        for content, marks in items:
            cells.append({"r": r, "c": 1, "from": [2, 1], "paras": [content]})
            for i in range(m):
                cells.append({"r": r, "c": 2 + i, "from": [2, 2], "paras": ["●" if i in marks else ""]})
            r += 1
    rows = [1848, 1848] + [2600] * (r - 2)
    return {"t": "table", "proto": 69, "cols": cols, "rows": rows, "cells": cells}

def sched_table(rows, attendee):
    cols = [11063, 10497, 26628]
    cells = [{"r": 0, "c": i, "from": [0, i], "paras": [h]} for i, h in enumerate(["날짜", "참석자", "작업 내용"])]
    cells.append({"r": 1, "c": 1, "rs": len(rows), "from": [1, 1], "paras": attendee})
    for i, (date, work) in enumerate(rows, start=1):
        cells.append({"r": i, "c": 0, "from": [1, 0], "paras": [date]})
        cells.append({"r": i, "c": 2, "from": [1, 2], "paras": [work]})
    return {"t": "table", "proto": 70, "cols": cols, "rows": [2480] + [2400] * len(rows), "cells": cells}

def tools_table(groups):
    """groups: [(name, [(item, detail) ...]) ...]"""
    cols = [11063, 12761, 23798]
    cells = [{"r": 0, "c": i, "from": [0, i], "paras": [h]} for i, h in enumerate(["구분", "항목", "적용 내역"])]
    r = 1
    for name, items in groups:
        cells.append({"r": r, "c": 0, "rs": len(items), "from": [1, 0], "paras": [name]})
        for item, detail in items:
            cells.append({"r": r, "c": 1, "from": [1, 1], "paras": [item]})
            cells.append({"r": r, "c": 2, "from": [1, 2], "paras": [detail]})
            r += 1
    return {"t": "table", "proto": 76, "cols": cols, "rows": [2797] + [2400] * (r - 1), "cells": cells}

def info_table(team, project, members):
    """page-1 table, same grid as the sample: 팀명 / 프로젝트 명 / 팀원(이름·학번·반) + photo column (rows 2..end).
    Member rows share the sample's 13785 height so the table keeps the sample's size."""
    cols = [7700, 5554, 7390, 3863, 21686]
    n = len(members)
    cells = [
        {"r": 0, "c": 0, "from": [0, 0], "paras": ["팀명"]},
        {"r": 0, "c": 1, "cs": 4, "from": [0, 1], "paras": [team]},
        {"r": 1, "c": 0, "from": [1, 0], "paras": ["프로젝트 명"]},
        {"r": 1, "c": 1, "cs": 4, "from": [1, 1], "paras": [project]},
        {"r": 2, "c": 0, "rs": 1 + n, "from": [2, 0], "paras": ["팀원"]},
        {"r": 2, "c": 1, "from": [2, 1], "paras": ["이름"]},
        {"r": 2, "c": 2, "from": [2, 2], "paras": ["학번"]},
        {"r": 2, "c": 3, "from": [2, 3], "paras": ["반"]},
        {"r": 2, "c": 4, "rs": 1 + n, "from": [2, 4], "paras": [""]},
    ]
    for i, (name, sid, cls) in enumerate(members):
        src = 5 if i == n - 1 else 3
        cells += [
            {"r": 3 + i, "c": 1, "from": [src, 1], "paras": [name]},
            {"r": 3 + i, "c": 2, "from": [src, 2], "paras": [sid]},
            {"r": 3 + i, "c": 3, "from": [src, 3], "paras": [cls]},
        ]
    return {"cols": cols, "rows": [2339, 2339, 2339] + [13785 // n] * n, "cells": cells}
