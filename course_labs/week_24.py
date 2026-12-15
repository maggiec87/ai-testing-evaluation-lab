DIMS=('test_design','python','debugging','api','communication')
def interview_average(scores):
    if set(scores)!=set(DIMS) or any(not 1<=v<=5 for v in scores.values()): raise ValueError('invalid scorecard')
    return sum(scores.values())/len(DIMS)

def star_complete(story): return all(str(story.get(k,'')).strip() for k in ('situation','task','action','result'))
