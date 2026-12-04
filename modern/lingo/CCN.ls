-- ===== member 4 [script] name='' spec=0001
on exitFrame
  go to the frame
end

-- ===== member 5 [script] name='' spec=0001
on mouseUp
  set var1=random(8999)+1000
  set var2=(var1*var1-14200)/20
  put var1&&"-"&&var2 into field "output"
end

-- ===== member 6 [script] name='' spec=0003
on startMovie
  set var1=random(8999)+1000
  set var2=integer((var1*var1-14200)/20)
  put var1&&"-"&&var2 into field "output"
  put "" into field "input"
end

-- ===== member 11 [script] name='' spec=0001
on mouseDown
  
  put char 1 to 4 of field "input" into var1
  set var2=integer((var1*var1-14200)/20)
  put var1, var2
  
  if integer(char 6 to 15 of field "input")= var2 or ¬
  integer(char 6 to 15 of field "input")= var2 +1 or ¬
  integer(char 6 to 15 of field "input")= var2 -1 then 
    go to "valid"
  else 
    go to "invalid"
  end if
end

-- ===== member 17 [script] name='' spec=0001
on exitFrame
  --if the machineType = 256 then
  -- go to frame 115 of movie "intro"
  --else
  -- go to frame 115 of movie "macintro"
  -- end if
  --end if
  quit
end

-- ===== member 18 [script] name='' spec=0001
on mousedown
  go "exit"
end

