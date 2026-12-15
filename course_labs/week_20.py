def valid_tool_call(name,args,schemas): return name in schemas and bool(args) and set(args).issubset(schemas[name])

def transition(state,event):
    table={('start','plan'):'planned',('planned','call'):'running',('running','success'):'completed',('running','error'):'needs_review'}
    if (state,event) not in table: raise ValueError('invalid transition')
    return table[(state,event)]
