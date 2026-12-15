ALLOWED={'factual_error','omission','format_error','instruction_error','unsafe_output','latency'}
def classify_failures(labels):
    if set(labels)-ALLOWED: raise ValueError('unknown failure label')
    return sorted(set(labels))

def rough_word_count(text): return len(text.split())
