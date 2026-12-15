def word_overlap(reference,answer):
    import re
    words=lambda s:set(re.findall(r'[a-z0-9]+',s.lower()))
    expected=words(reference)
    return (1.0 if not words(answer) else 0.0) if not expected else len(expected&words(answer))/len(expected)
